import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { VerdocsContactPicker } from './verdocs-contact-picker';

const ROLE = { first_name: 'Test', last_name: 'Signer', email: 'test@example.com', auth_methods: ['kba'], dob: '1982-01-13', ssn_last_4: '1234' } as any;

const load = (templateRole: any, requireMatch = false) =>
  newSpecPage({
    components: [VerdocsContactPicker],
    template: () => <verdocs-contact-picker templateRole={templateRole} requireMatch={requireMatch}></verdocs-contact-picker>,
  });

// Renders the picker for a role, submits it, and returns what it emitted
const submit = async (templateRole: any, requireMatch = false) => {
  const page = await load(templateRole, requireMatch);
  const picker = page.rootInstance as VerdocsContactPicker;
  const emitted: any[] = [];
  picker.next = { emit: (detail: any) => emitted.push(detail) } as any;
  picker.handleSubmit({ stopPropagation: () => {} });
  return emitted[0];
};

describe('verdocs-contact-picker', () => {
  it('renders without crashing', async () => {
    const page = await newSpecPage({
      components: [VerdocsContactPicker],
      html: '<verdocs-contact-picker></verdocs-contact-picker>',
    });
    expect(page.root).toBeTruthy();
  });

  it("doesn't send the DOB or SSN last 4 when the recipient doesn't have to match", async () => {
    const detail = await submit(ROLE);

    expect(detail.match_identifiers).toBe(false);
    expect(detail.dob).toEqual('');
    expect(detail.ssn_last_4).toEqual('');
  });

  it('sends the DOB and SSN last 4 when the recipient must match', async () => {
    const detail = await submit({ ...ROLE, match_identifiers: true });

    expect(detail.match_identifiers).toBe(true);
    expect(detail.dob).toEqual('1982-01-13');
    expect(detail.ssn_last_4).toEqual('1234');
  });

  it('sends the DOB and SSN last 4 for ID check recipients too', async () => {
    const detail = await submit({ ...ROLE, auth_methods: ['id'], match_identifiers: true });

    expect(detail.match_identifiers).toBe(true);
    expect(detail.dob).toEqual('1982-01-13');
    expect(detail.ssn_last_4).toEqual('1234');
  });

  it.each(['kba', 'id'])("won't let the sender finish a matching %s recipient without both values", async method => {
    const isDisabled = async (values: any) => {
      const page = await load({ ...ROLE, auth_methods: [method], match_identifiers: true, ...values });
      const buttons = Array.from(page.root.querySelectorAll('verdocs-button')) as any[];
      return buttons.find(button => button.getAttribute('label') === 'Done').hasAttribute('disabled');
    };

    expect(await isDisabled({})).toBe(false);
    expect(await isDisabled({ dob: '' })).toBe(true);
    expect(await isDisabled({ ssn_last_4: '' })).toBe(true);
    expect(await isDisabled({ ssn_last_4: '123' })).toBe(true);
    expect(await isDisabled({ ssn_last_4: '12a4' })).toBe(true);
  });

  it('only takes digits for the SSN last 4', async () => {
    const page = await load({ ...ROLE, match_identifiers: true });
    const input = page.root.querySelector('input[inputmode="numeric"]') as HTMLInputElement;

    input.value = '56a';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    expect(input.value).toEqual('56');
    expect((page.rootInstance as VerdocsContactPicker).ssn_last_4).toEqual('56');
  });

  it('turns matching on and locks it when the organization requires it', async () => {
    const page = await load({ ...ROLE, match_identifiers: false }, true);
    const checkbox = page.root.querySelector('verdocs-checkbox');
    expect(checkbox.hasAttribute('checked')).toBe(true);
    expect(checkbox.hasAttribute('disabled')).toBe(true);

    const detail = await submit({ ...ROLE, match_identifiers: false }, true);
    expect(detail.match_identifiers).toBe(true);
    expect(detail.dob).toEqual('1982-01-13');
  });

  it("doesn't require matching for recipients without KBA or an ID check", async () => {
    const detail = await submit({ ...ROLE, auth_methods: ['email'], delegator: true }, true);

    expect(detail.match_identifiers).toBe(false);
    expect(detail.delegator).toBe(true);
  });

  it("doesn't let recipients who must match delegate", async () => {
    const page = await load({ ...ROLE, match_identifiers: true, delegator: true });
    const pill = Array.from(page.root.querySelectorAll('button.pill')).find(button => button.textContent.includes('May delegate'));
    expect(pill.hasAttribute('disabled')).toBe(true);
    expect(pill.getAttribute('aria-pressed')).toEqual('false');

    expect((await submit({ ...ROLE, match_identifiers: true, delegator: true })).delegator).toBe(false);
  });

  it("turns matching off when there's no KBA or ID check, since nothing would check it", async () => {
    const detail = await submit({ ...ROLE, auth_methods: ['email'], match_identifiers: true });

    expect(detail.match_identifiers).toBe(false);
    expect(detail.dob).toEqual('');
  });
});
