import IMask from 'imask';
import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { VerdocsKbaDialog } from './verdocs-kba-dialog';
import { VerdocsTextInput } from '../../controls/verdocs-text-input/verdocs-text-input';

const mockIMask = IMask as unknown as jest.Mock;

describe('verdocs-kba-dialog', () => {
  beforeEach(() => mockIMask.mockReset().mockReturnValue({ destroy: jest.fn() }));

  it('renders without crashing', async () => {
    const page = await newSpecPage({
      components: [VerdocsKbaDialog],
      html: '<verdocs-kba-dialog></verdocs-kba-dialog>',
    });
    expect(page.root).toBeTruthy();
  });

  it('masks nothing on steps without a date of birth input', async () => {
    await newSpecPage({ components: [VerdocsKbaDialog], html: '<verdocs-kba-dialog mode="choice"></verdocs-kba-dialog>' });
    expect(mockIMask).not.toHaveBeenCalled();
  });

  it('masks the date of birth input once across renders', async () => {
    const page = await newSpecPage({ components: [VerdocsKbaDialog], html: '<verdocs-kba-dialog mode="identity"></verdocs-kba-dialog>' });
    page.rootInstance.updatedRecipient = { ...page.rootInstance.updatedRecipient, dob: '01/02/1980' };
    await page.waitForChanges();

    expect(mockIMask).toHaveBeenCalledTimes(1);
  });

  it("doesn't carry the sender's date of birth or SSN last 4 into what the signer submits", async () => {
    const recipient = { first_name: 'Pat', last_name: 'Signer', dob: '01/13/1982', ssn_last_4: '1234' } as any;
    const page = await newSpecPage({
      components: [VerdocsKbaDialog],
      template: () => <verdocs-kba-dialog mode="identity" recipient={recipient}></verdocs-kba-dialog>,
    });

    expect(page.rootInstance.updatedRecipient).toMatchObject({ first_name: 'Pat', last_name: 'Signer', dob: '', ssn_last_4: '' });
  });

  it('only lets the signer submit exactly four SSN digits', async () => {
    const recipient = { first_name: 'Pat', last_name: 'Signer', address: '1 Main St', zip: '62701' } as any;
    const page = await newSpecPage({
      components: [VerdocsKbaDialog, VerdocsTextInput],
      template: () => <verdocs-kba-dialog mode="identity" recipient={recipient}></verdocs-kba-dialog>,
    });
    page.rootInstance.agreed = true;
    page.rootInstance.updatedRecipient = { ...page.rootInstance.updatedRecipient, dob: '01/02/1980' };
    await page.waitForChanges();

    const input = page.root.querySelector('input[type="tel"]') as HTMLInputElement;
    const type = async (value: string) => {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await page.waitForChanges();
      return { shown: input.value, canSubmit: !page.root.querySelector('verdocs-button[label="Submit"]').hasAttribute('disabled') };
    };

    expect(await type('123')).toEqual({ shown: '123', canSubmit: false });
    // The digits didn't change, so only the letter has to go
    expect(await type('123a')).toEqual({ shown: '123', canSubmit: false });
    expect(await type('1234')).toEqual({ shown: '1234', canSubmit: true });
    expect(await type('123-45-6789')).toEqual({ shown: '123456789', canSubmit: false });
  });

  it('removes the mask when the date of birth input goes away', async () => {
    const destroy = jest.fn();
    mockIMask.mockReturnValue({ destroy });
    const page = await newSpecPage({ components: [VerdocsKbaDialog], html: '<verdocs-kba-dialog mode="identity"></verdocs-kba-dialog>' });
    page.root.mode = 'choice';
    await page.waitForChanges();

    expect(destroy).toHaveBeenCalledTimes(1);
  });
});
