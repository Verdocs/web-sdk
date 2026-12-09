import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { VerdocsContactPicker } from './verdocs-contact-picker';

const ROLE = { first_name: 'Test', last_name: 'Signer', email: 'test@example.com', auth_methods: ['kba'], dob: '1982-01-13', ssn_last_4: '1234' } as any;

// Renders the picker for a role, submits it, and returns what it emitted
const submit = async (templateRole: any) => {
  const page = await newSpecPage({
    components: [VerdocsContactPicker],
    template: () => <verdocs-contact-picker templateRole={templateRole}></verdocs-contact-picker>,
  });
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

  it("turns matching off when KBA isn't selected, since nothing would check it", async () => {
    const detail = await submit({ ...ROLE, auth_methods: ['email'], match_identifiers: true });

    expect(detail.match_identifiers).toBe(false);
    expect(detail.dob).toEqual('');
  });
});
