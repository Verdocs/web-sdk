jest.mock('tinybase', () => {
  const rows: Record<string, Record<string, unknown>> = {};

  const createMockStore = () => ({
    delTables: () => {
      Object.keys(rows).forEach(key => delete rows[key]);
    },
    delValues: () => {},
    hasRow: (tableId: string, rowId: string) => !!rows[`${tableId}:${rowId}`],
    getRow: (tableId: string, rowId: string) => rows[`${tableId}:${rowId}`] || {},
    setRow: (tableId: string, rowId: string, row: Record<string, unknown>) => {
      rows[`${tableId}:${rowId}`] = row;
    },
    addRowListener: (_tableId: string, _rowId: string, _callback: () => void) => 'listener-id',
    delListener: (_listenerId: string) => {},
  });

  return {
    createStore: createMockStore,
    Row: class {},
  };
});

jest.mock('../../../utils/Toast', () => ({
  VerdocsToast: jest.fn(),
}));

jest.mock('@verdocs/js-sdk', () => {
  const actualSdk = jest.requireActual('@verdocs/js-sdk');

  class FakeEndpoint {
    static getDefault() {
      return new FakeEndpoint();
    }

    api = {
      get: jest.fn().mockResolvedValue({}),
      post: jest.fn().mockResolvedValue({}),
      put: jest.fn().mockResolvedValue({}),
      delete: jest.fn().mockResolvedValue({}),
    };

    profile = {};
    session = {};

    loadSession() {}

    onSessionChanged() {}

    setTimeout() {}

    setBaseURL() {}

    getBaseURL() {
      return '';
    }
  }

  return {
    ...actualSdk,
    VerdocsEndpoint: FakeEndpoint,
    startSigningSession: jest.fn(),
    getEnvelope: jest.fn(),
    envelopeRecipientSubmit: jest.fn(),
    envelopeRecipientAgree: jest.fn(),
    envelopeRecipientDecline: jest.fn(),
    verifySigner: jest.fn(),
  };
});

import {newSpecPage} from '@stencil/core/testing';
import {envelopeRecipientAgree, envelopeRecipientDecline, envelopeRecipientSubmit, getEnvelope, ISignerTokenResponse, startSigningSession, verifySigner} from '@verdocs/js-sdk';
import {VerdocsToast} from '../../../utils/Toast';
import {VerdocsSign} from './verdocs-sign';

const mockRecipient = {
  role_name: 'Recipient 1',
  type: 'signer',
  status: 'opened',
  agreed: false,
  auth_step: null,
};

const mockEnvelope = {
  id: 'env-1',
  name: 'Test Envelope',
  status: 'sent',
  fields: [
    {
      name: 'signature-1',
      type: 'signature',
      role_name: 'Recipient 1',
      document_id: 'doc-1',
      page: 1,
      required: true,
      value: 'sig-id',
      readonly: false,
    },
  ],
  documents: [
    {
      id: 'doc-1',
      name: 'Contract.pdf',
      type: 'attachment',
      pages: 1,
      order: 1,
      created_at: '2024-01-01T00:00:00.000Z',
      page_sizes: {
        1: {width: 612, height: 792},
      },
    },
  ],
  organization: {},
  recipients: [mockRecipient],
};

const mockSessionResponse = {
  access_token: 'test-token',
  envelope: mockEnvelope,
  recipient: mockRecipient,
  brand: null,
} as unknown as ISignerTokenResponse;

interface CreatePageOptions {
  envelopeId?: string;
  roleId?: string;
  inviteCode?: string;
}

const createPage = async (options: CreatePageOptions = {}) => {
  const envelopeId = options.envelopeId ?? '';
  const roleId = options.roleId ?? '';
  const inviteCode = options.inviteCode ?? '';

  return newSpecPage({
    components: [VerdocsSign],
    html: `<verdocs-sign envelope-id="${envelopeId}" role-id="${roleId}" invite-code="${inviteCode}"></verdocs-sign>`,
  });
};

const loadInstance = async (overrides: Partial<typeof mockRecipient> = {}) => {
  const page = await createPage({
    envelopeId: 'env-1',
    roleId: 'role-1',
    inviteCode: 'invite-1',
  });
  const instance = page.rootInstance as VerdocsSign;

  instance.processAuthResponse({
    ...mockSessionResponse,
    recipient: {...mockRecipient, ...overrides} as ISignerTokenResponse['recipient'],
  });

  return {page, instance};
};

const loadSigningView = async () => {
  const {page, instance} = await loadInstance();

  instance.agreed = true;
  await page.waitForChanges();

  return {page, instance};
};

describe('verdocs-sign', () => {
  // The missing-field check repeats every few seconds, which would keep the test run open; tests call it directly instead
  let intervals: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    intervals = jest.spyOn(globalThis, 'setInterval').mockImplementation((() => 0) as any);
    (startSigningSession as jest.Mock).mockResolvedValue(mockSessionResponse);
    (getEnvelope as jest.Mock).mockResolvedValue(mockEnvelope);
    (envelopeRecipientSubmit as jest.Mock).mockResolvedValue({});

    global.IntersectionObserver = class {
      observe() {}

      disconnect() {}

      unobserve() {}
    } as any;
  });

  afterEach(() => {
    intervals.mockRestore();
  });

  describe('componentDidLoad', () => {
    it('emits sdkError when envelopeId is missing', async () => {
      const page = await createPage();
      const instance = page.rootInstance as VerdocsSign;
      const sdkErrorSpy = jest.spyOn(instance.sdkError, 'emit');

      instance.roleId = 'role-1';
      instance.inviteCode = 'invite-1';
      await instance.componentDidLoad();

      const expected = '[SIGN] Missing required envelopId';

      expect(sdkErrorSpy.mock.calls[0][0].message).toBe(expected);
      expect(startSigningSession).not.toHaveBeenCalled();
      expect(instance.showLoadError).toBe(false);
    });

    it('shows the load error dialog when signing session initialization fails', async () => {
      (startSigningSession as jest.Mock).mockRejectedValue(new Error('Invalid invite'));
      const page = await createPage({
        envelopeId: 'env-1',
        roleId: 'role-1',
        inviteCode: 'bad-invite',
      });
      const instance = page.rootInstance as VerdocsSign;
      const expected = 'Unable to Start Signing';

      await page.waitForChanges();

      expect(instance.showLoadError).toBe(true);
      expect(page.root.querySelector('verdocs-ok-dialog')?.getAttribute('heading')).toBe(expected);
    });

    it('initializes the signing session when required props are provided', async () => {
      const page = await createPage({
        envelopeId: 'env-1',
        roleId: 'role-1',
        inviteCode: 'invite-1',
      });
      const instance = page.rootInstance as VerdocsSign;

      await page.waitForChanges();

      const expected = {
        callCount: 1,
        envelopeName: mockEnvelope.name,
      };

      expect(startSigningSession).toHaveBeenCalledTimes(expected.callCount);
      expect(instance.envelope?.name).toBe(expected.envelopeName);
    });
  });

  describe('retrySigningSession', () => {
    it('retries session initialization after a load error', async () => {
      (startSigningSession as jest.Mock).mockRejectedValueOnce(new Error('Invalid invite')).mockResolvedValueOnce(mockSessionResponse);

      const page = await createPage({
        envelopeId: 'env-1',
        roleId: 'role-1',
        inviteCode: 'invite-1',
      });
      const instance = page.rootInstance as VerdocsSign;

      await page.waitForChanges();
      await instance.retrySigningSession();
      await page.waitForChanges();

      const expected = {
        callCount: 2,
        showLoadError: false,
        envelopeName: mockEnvelope.name,
      };

      expect(startSigningSession).toHaveBeenCalledTimes(expected.callCount);
      expect(instance.showLoadError).toBe(expected.showLoadError);
      expect(instance.envelope?.name).toBe(expected.envelopeName);
    });
  });

  describe('processAuthResponse', () => {
    it('enters the done view when the recipient has already submitted', async () => {
      const page = await createPage();
      const instance = page.rootInstance as VerdocsSign;

      instance.processAuthResponse({
        ...mockSessionResponse,
        recipient: {...mockRecipient, status: 'submitted'} as ISignerTokenResponse['recipient'],
      });
      await page.waitForChanges();

      const expected = {
        submitted: true,
        isDone: true,
        showDone: true,
      };

      expect(instance.submitted).toBe(expected.submitted);
      expect(instance.isDone).toBe(expected.isDone);
      expect(instance.showDone).toBe(expected.showDone);
      expect(page.root.querySelector('verdocs-view')).toBeTruthy();
    });

    it('keeps the envelope brand in the done view', async () => {
      const page = await createPage();
      const instance = page.rootInstance as VerdocsSign;
      const expected = {key: 'acme', powered_by_label: 'Acme'};

      instance.processAuthResponse({
        ...mockSessionResponse,
        brand: expected,
        recipient: {...mockRecipient, status: 'submitted'} as ISignerTokenResponse['recipient'],
      } as unknown as ISignerTokenResponse);
      await page.waitForChanges();

      expect((page.root.querySelector('verdocs-view') as any).brand).toEqual(expected);
    });
  });

  describe('handleSubmitSuccess', () => {
    it('marks the recipient as submitted and shows the done dialog', async () => {
      const {instance} = await loadInstance();
      const envelopeUpdatedSpy = jest.spyOn(instance.envelopeUpdated, 'emit');

      await instance.handleSubmitSuccess();

      const expected = {
        submitted: true,
        showDone: true,
        nextSubmits: false,
        signingProgressMode: 'completed',
        event: 'submitted',
      };

      expect(instance.submitted).toBe(expected.submitted);
      expect(instance.showDone).toBe(expected.showDone);
      expect(instance.nextSubmits).toBe(expected.nextSubmits);
      expect(instance.signingProgressMode).toBe(expected.signingProgressMode);
      expect(envelopeUpdatedSpy.mock.calls[0][0].event).toBe(expected.event);
    });

    it('still shows the done dialog when refreshing the envelope fails', async () => {
      (getEnvelope as jest.Mock).mockRejectedValue(new Error('Network error'));
      const {instance} = await loadInstance();

      await instance.handleSubmitSuccess();

      const expected = {
        submitted: true,
        showDone: true,
      };

      expect(instance.submitted).toBe(expected.submitted);
      expect(instance.showDone).toBe(expected.showDone);
    });
  });

  describe('declining', () => {
    it('emits envelopeUpdated once the decline goes through', async () => {
      (envelopeRecipientDecline as jest.Mock).mockResolvedValue({});
      const {page, instance} = await loadSigningView();
      const envelopeUpdatedSpy = jest.spyOn(instance.envelopeUpdated, 'emit');

      instance.declining = true;
      await page.waitForChanges();
      page.root.querySelector('verdocs-ok-dialog').dispatchEvent(new CustomEvent('next'));
      await new Promise(resolve => setTimeout(resolve, 0));

      expect(envelopeRecipientDecline).toHaveBeenCalledTimes(1);
      expect(envelopeUpdatedSpy.mock.calls[0][0].event).toBe('declined');
    });
  });

  describe('KBA', () => {
    const QUESTIONS = [{type: 'street', prompt: 'Which street have you lived on?', answer: ['Elm', 'Oak']}];
    const IDENTITY = {auth_method: 'kba', first_name: 'Pat', last_name: 'Signer'} as any;

    const loadKBA = (kba: string) => loadInstance({agreed: true, auth_step: 'kba', auth_method_states: {kba}, kba_questions: kba ? QUESTIONS : null} as any);

    const respondWith = (kba: string) =>
      (verifySigner as jest.Mock).mockResolvedValue({
        ...mockSessionResponse,
        recipient: {...mockRecipient, agreed: true, auth_step: 'kba', auth_method_states: {kba}, kba_questions: kba ? QUESTIONS : null},
      });

    const settle = () => new Promise(resolve => setTimeout(resolve, 0));

    it('asks challenge questions from the first one after the main questions', async () => {
      const {page, instance} = await loadKBA('questions');
      instance.kbaChoices = ['Elm'];
      respondWith('challenge');

      instance.handleAuthenticateSigner({auth_method: 'kba', responses: []} as any);
      await settle();
      await page.waitForChanges();

      const dialog = page.root.querySelector('verdocs-kba-dialog') as any;
      expect(instance.kbaChoices).toEqual([]);
      expect(dialog.getAttribute('helptitle')).toEqual('Just a couple more questions');
      expect(page.root.querySelector('verdocs-spinner')).toBeNull();
    });

    // With retries, a count here would read as "attempt 1 of 3"
    it('counts steps on the questions but not on the identity step', async () => {
      const identity = await loadKBA('');
      await identity.page.waitForChanges();
      expect(identity.page.root.querySelector('verdocs-kba-dialog').getAttribute('steps')).toEqual('1');

      const questions = await loadKBA('questions');
      await questions.page.waitForChanges();
      expect(questions.page.root.querySelector('verdocs-kba-dialog').getAttribute('steps')).toEqual(String(QUESTIONS.length));
    });

    it('returns the signer to the identity step with a message when they have another attempt', async () => {
      const {page, instance} = await loadKBA('questions');
      respondWith('');

      instance.handleAuthenticateSigner({auth_method: 'kba', responses: []} as any);
      await settle();
      await page.waitForChanges();

      expect(page.root.querySelector('verdocs-kba-dialog').getAttribute('mode')).toEqual('identity');
      expect(VerdocsToast).toHaveBeenCalledWith(expect.stringContaining('check your details and try again'), {style: 'info'});
      expect(instance.isDone).toBe(false);
    });

    it("doesn't show the retry message when the signer moves on to questions", async () => {
      const {instance} = await loadKBA('');
      respondWith('questions');

      instance.handleAuthenticateSigner(IDENTITY);
      await settle();

      expect(VerdocsToast).not.toHaveBeenCalled();
    });

    it('tells the API it supports retries with every KBA request, and no other kind', async () => {
      const {instance} = await loadKBA('');
      respondWith('questions');

      const requests = [IDENTITY, {auth_method: 'kba', responses: []}, {auth_method: 'passcode', code: '1234'}] as any[];
      for (const request of requests) {
        instance.handleAuthenticateSigner(request);
        await settle();
      }

      expect((verifySigner as jest.Mock).mock.calls.map(([, request]) => request)).toEqual([
        {...requests[0], supports_retries: true},
        {...requests[1], supports_retries: true},
        requests[2],
      ]);
    });

    it('sends one attempt when the signer submits twice, and allows another once it settles', async () => {
      const {instance} = await loadKBA('');
      respondWith('');

      instance.handleAuthenticateSigner(IDENTITY);
      instance.handleAuthenticateSigner(IDENTITY);
      expect(verifySigner).toHaveBeenCalledTimes(1);

      await settle();
      instance.handleAuthenticateSigner(IDENTITY);
      expect(verifySigner).toHaveBeenCalledTimes(2);
      await settle();
    });

    it('shows the questions again after an error, instead of a spinner', async () => {
      const {page, instance} = await loadKBA('questions');
      instance.kbaChoices = ['Elm'];
      (verifySigner as jest.Mock).mockRejectedValue(new Error('Network Error'));

      instance.handleAuthenticateSigner({auth_method: 'kba', responses: []} as any);
      await settle();
      await page.waitForChanges();

      expect(page.root.querySelector('verdocs-kba-dialog')).toBeTruthy();
      expect(page.root.querySelector('verdocs-spinner')).toBeNull();
    });
  });

  describe('delegating', () => {
    it.each([
      [false, true],
      [true, false],
    ])('when the recipient must match is %s, offers delegation: %s', async (match_identifiers, expected) => {
      const {instance} = await loadInstance({delegator: true, match_identifiers} as any);
      expect(instance.canDelegate()).toBe(expected);
    });
  });

  describe('handleDoneDialogDismiss', () => {
    it('transitions into the done view after the dialog is dismissed', async () => {
      const {page, instance} = await loadSigningView();

      instance.submitted = true;
      instance.showDone = true;
      await page.waitForChanges();

      await instance.handleDoneDialogDismiss();

      const expected = {
        showDone: false,
        isDone: true,
      };

      expect(instance.showDone).toBe(expected.showDone);
      expect(instance.isDone).toBe(expected.isDone);
    });
  });

  describe('checkRecipientFields', () => {
    it('does not re-enable the finish button after submission', async () => {
      const {instance} = await loadInstance();

      instance.submitted = true;
      instance.nextSubmits = false;
      instance.nextButtonLabel = 'Next';
      instance.checkRecipientFields();

      const expected = {
        nextSubmits: false,
        nextButtonLabel: 'Next',
      };

      expect(instance.nextSubmits).toBe(expected.nextSubmits);
      expect(instance.nextButtonLabel).toBe(expected.nextButtonLabel);
    });
  });

  describe('radios in the same group', () => {
    const radio = (name: string, value: string | null, group = '') => ({
      name,
      type: 'radio',
      role_name: 'Recipient 1',
      document_id: 'doc-1',
      page: 1,
      required: true,
      readonly: false,
      value,
      group,
    });
    const loadWith = async (fields: ReturnType<typeof radio>[]) => {
      const page = await createPage({envelopeId: 'env-1', roleId: 'role-1', inviteCode: 'invite-1'});
      const instance = page.rootInstance as VerdocsSign;
      instance.processAuthResponse({...mockSessionResponse, envelope: {...mockEnvelope, fields}} as unknown as ISignerTokenResponse);
      return instance;
    };
    const valueOf = (instance: VerdocsSign, name: string) => instance.getRecipientFields().find(field => field.name === name)?.value;

    it('keeps one pick among ungrouped radios and lets the signer finish', async () => {
      const instance = await loadWith([radio('no_loss', 'true'), radio('existing_loss', null)]);

      instance.updateRecipientFieldValue('existing_loss', {value: 'true', settings: {}});

      expect(valueOf(instance, 'no_loss')).toBeNull();
      expect(valueOf(instance, 'existing_loss')).toBe('true');
      expect(instance.nextSubmits).toBe(true);
    });

    it('waits for a pick before the signer can finish', async () => {
      const instance = await loadWith([radio('no_loss', null), radio('existing_loss', null)]);

      instance.checkRecipientFields();

      expect(instance.nextSubmits).toBe(false);
    });

    it('leaves a pick in another group alone and still wants one from each', async () => {
      const instance = await loadWith([radio('no_loss', 'true'), radio('pay_by_card', null, 'payment'), radio('pay_by_cash', null, 'payment')]);

      instance.checkRecipientFields();
      expect(instance.nextSubmits).toBe(false);

      instance.updateRecipientFieldValue('pay_by_card', {value: 'true', settings: {}});

      expect(valueOf(instance, 'no_loss')).toBe('true');
      expect(instance.nextSubmits).toBe(true);
    });
  });

  describe('approvers', () => {
    it('labels the button Approve and explains the step after the disclosures', async () => {
      (envelopeRecipientAgree as jest.Mock).mockResolvedValue({});
      const {page, instance} = await loadInstance({type: 'approver', role_name: 'Reviewer'});

      instance.handleClickAgree();
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();

      expect(instance.nextButtonLabel).toBe('Approve');
      expect(instance.nextSubmits).toBe(true);
      expect(page.root.querySelectorAll('verdocs-ok-dialog').length).toBe(1);
    });

    it('explains the step again when an approver returns before submitting', async () => {
      const {page, instance} = await loadInstance({type: 'approver', role_name: 'Reviewer', agreed: true});
      await page.waitForChanges();

      expect(instance.nextButtonLabel).toBe('Approve');
      expect(page.root.querySelectorAll('verdocs-ok-dialog').length).toBe(1);
    });

    it('does not show the approver dialog to signers', async () => {
      (envelopeRecipientAgree as jest.Mock).mockResolvedValue({});
      const {page, instance} = await loadInstance();

      instance.handleClickAgree();
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();

      expect(instance.showApproverIntro).toBe(false);
      expect(page.root.querySelectorAll('verdocs-ok-dialog').length).toBe(0);
    });
  });

  describe('checkForMissingFields', () => {
    // A page the way verdocs-envelope-document-page presents itself, with its image loaded or still loading
    const addPage = (instance: VerdocsSign, loaded: boolean) => {
      const page: any = document.createElement('verdocs-envelope-document-page');
      page.documentId = 'doc-1';
      page.pageNumber = 1;
      const image = document.createElement('img');
      Object.defineProperty(image, 'complete', {value: loaded});
      Object.defineProperty(image, 'naturalWidth', {value: loaded ? 612 : 0});
      page.appendChild(image);
      instance.el.appendChild(page);
    };

    const watch = async (loaded: boolean, submitted = false) => {
      const {instance} = await loadInstance();
      const reported = jest.fn();
      instance.fieldNotVisible = {emit: reported} as any;
      instance.submitted = submitted;
      addPage(instance, loaded);
      return {instance, reported};
    };

    it('reports a field missing from a loaded page once it stays missing through two checks', async () => {
      const {instance, reported} = await watch(true);

      instance.checkForMissingFields();
      expect(reported).not.toHaveBeenCalled();

      instance.checkForMissingFields();
      instance.checkForMissingFields();
      expect(reported).toHaveBeenCalledTimes(1);
      expect(reported).toHaveBeenCalledWith(expect.objectContaining({problem: 'never drawn', field: expect.objectContaining({name: 'signature-1'})}));
    });

    it('waits for a page whose image has not loaded yet', async () => {
      const {instance, reported} = await watch(false);

      instance.checkForMissingFields();
      instance.checkForMissingFields();

      expect(reported).not.toHaveBeenCalled();
    });

    it('stops once the signer has submitted', async () => {
      const {instance, reported} = await watch(true, true);

      instance.checkForMissingFields();
      instance.checkForMissingFields();

      expect(reported).not.toHaveBeenCalled();
    });
  });

  describe('handlePageRendered', () => {
    it('tries a field once more before reporting that it never drew', async () => {
      const {instance} = await loadInstance();
      instance.roleId = 'Recipient 1';
      const reported = jest.fn();
      instance.fieldNotVisible = {emit: reported} as any;
      const pageInfo = {
        containerId: 'no-such-page',
        documentId: 'doc-1',
        pageNumber: 1,
        naturalWidth: 612,
        naturalHeight: 792,
        renderedWidth: 612,
        renderedHeight: 792,
        xScale: 1,
        yScale: 1,
      };

      instance.handlePageRendered({detail: pageInfo});
      expect(reported).not.toHaveBeenCalled();

      await new Promise(resolve => setTimeout(resolve, 350));
      expect(reported).toHaveBeenCalledTimes(1);
      expect(reported).toHaveBeenCalledWith(
        expect.objectContaining({problem: 'not drawn', role_name: 'Recipient 1', field: expect.objectContaining({name: 'signature-1', page: 1})}),
      );
      expect(reported.mock.calls[0][0].field).not.toHaveProperty('value');
    });
  });

  describe('saveFieldChange', () => {
    const putFor = (instance: VerdocsSign) => (instance.endpoint as any).api.put as jest.Mock;
    const savedValues = (instance: VerdocsSign) => putFor(instance).mock.calls.map(call => call[1].value);
    const httpError = (status: number) => Object.assign(new Error(`Request failed with status code ${status}`), {response: {status, data: {}}});

    // Backoff waits run at once, and we keep their lengths
    const skipWaits = () => {
      const waits: number[] = [];
      const spy = jest.spyOn(globalThis, 'setTimeout').mockImplementation(((fn: () => void, ms: number) => {
        waits.push(ms);
        fn();
        return 0;
      }) as any);
      return {waits, restore: () => spy.mockRestore()};
    };

    it('retries a dropped connection quietly and saves', async () => {
      const {instance} = await loadInstance();
      putFor(instance)
        .mockRejectedValueOnce(new Error('Network Error'))
        .mockResolvedValueOnce({data: {value: 'abc'}});
      const timers = skipWaits();

      await instance.saveFieldChange('text-1', 'abc', false);
      timers.restore();

      const expected = {values: ['abc', 'abc'], waits: [1000], toasts: 0};

      expect(savedValues(instance)).toEqual(expected.values);
      expect(timers.waits).toEqual(expected.waits);
      expect(VerdocsToast).toHaveBeenCalledTimes(expected.toasts);
    });

    it('alerts once, only after every attempt fails', async () => {
      const {instance} = await loadInstance();
      putFor(instance).mockRejectedValue(httpError(503));
      const timers = skipWaits();

      await instance.saveFieldChange('text-1', 'abc', false);
      timers.restore();

      const expected = {attempts: 4, waits: [1000, 2000, 4000], toasts: 1};

      expect(putFor(instance)).toHaveBeenCalledTimes(expected.attempts);
      expect(timers.waits).toEqual(expected.waits);
      expect(VerdocsToast).toHaveBeenCalledTimes(expected.toasts);
    });

    it('does not retry a value the server rejected', async () => {
      const {instance} = await loadInstance();
      putFor(instance).mockRejectedValue(httpError(400));

      await instance.saveFieldChange('text-1', 'abc', false);

      const expected = {attempts: 1, toasts: 1};

      expect(putFor(instance)).toHaveBeenCalledTimes(expected.attempts);
      expect(VerdocsToast).toHaveBeenCalledTimes(expected.toasts);
    });

    it('shows the expired session screen for any 401', async () => {
      const {instance} = await loadInstance();
      putFor(instance).mockRejectedValue(Object.assign(httpError(401), {response: {status: 401, data: {error: 'Invalid or expired token'}}}));

      await instance.saveFieldChange('text-1', 'abc', false);

      const expected = {attempts: 1, toasts: 0};

      expect(putFor(instance)).toHaveBeenCalledTimes(expected.attempts);
      expect(instance.fatalErrorHeader).toBeTruthy();
      expect(VerdocsToast).toHaveBeenCalledTimes(expected.toasts);
    });

    it('sends saves one at a time and skips a value replaced while it waited', async () => {
      const {instance} = await loadInstance();
      let finishFirst: (value: unknown) => void;
      putFor(instance)
        .mockImplementationOnce(() => new Promise(resolve => (finishFirst = resolve)))
        .mockResolvedValue({data: {}});

      const first = instance.saveFieldChange('text-1', 'x', false);
      instance.saveFieldChange('text-2', 'a', false);
      const last = instance.saveFieldChange('text-2', 'ab', false);
      await Promise.resolve();
      const sentWhileFirstPending = putFor(instance).mock.calls.length;

      finishFirst({data: {}});
      await Promise.all([first, last]);

      const expected = {sentWhileFirstPending: 1, values: ['x', 'ab']};

      expect(sentWhileFirstPending).toBe(expected.sentWhileFirstPending);
      expect(savedValues(instance)).toEqual(expected.values);
    });

    it('ignores a text field losing focus without a value', async () => {
      const {instance} = await loadInstance();
      const field = {name: 'text-1', type: 'textbox', role_name: 'Recipient 1'} as any;

      await instance.handleFieldChange(field, {target: {}});
      await instance.handleFieldChange(field, {target: {value: 'abc'}});

      const expected = ['abc'];

      expect(savedValues(instance)).toEqual(expected);
    });
  });

  describe('handleNext', () => {
    it('does not submit while an entry is unsaved', async () => {
      const {instance} = await loadInstance();
      (instance.endpoint as any).api.put.mockRejectedValue(Object.assign(new Error('Bad request'), {response: {status: 400, data: {}}}));
      await instance.saveFieldChange('text-1', 'abc', false);

      instance.nextSubmits = true;
      await instance.handleNext();

      const expected = {submitCallCount: 0, saveAttempts: 2, submitting: false};

      expect(envelopeRecipientSubmit).toHaveBeenCalledTimes(expected.submitCallCount);
      expect((instance.endpoint as any).api.put).toHaveBeenCalledTimes(expected.saveAttempts);
      expect(instance.submitting).toBe(expected.submitting);
    });

    it('saves a failed entry again before submitting', async () => {
      const {instance} = await loadInstance();
      (instance.endpoint as any).api.put.mockRejectedValueOnce(Object.assign(new Error('Bad request'), {response: {status: 400, data: {}}})).mockResolvedValue({data: {}});
      await instance.saveFieldChange('text-1', 'abc', false);

      instance.nextSubmits = true;
      await instance.handleNext();

      const expected = {submitCallCount: 1, saveAttempts: 2};

      expect(envelopeRecipientSubmit).toHaveBeenCalledTimes(expected.submitCallCount);
      expect((instance.endpoint as any).api.put).toHaveBeenCalledTimes(expected.saveAttempts);
    });

    it('does not submit again when the recipient is already submitted', async () => {
      const {instance} = await loadInstance();

      instance.nextSubmits = true;
      instance.submitted = true;
      await instance.handleNext();

      const expected = 0;

      expect(envelopeRecipientSubmit).toHaveBeenCalledTimes(expected);
    });

    it('submits the envelope when finish is clicked', async () => {
      const {instance} = await loadInstance();

      instance.nextSubmits = true;
      await instance.handleNext();

      const expected = {
        submitCallCount: 1,
        submitted: true,
        showDone: true,
      };

      expect(envelopeRecipientSubmit).toHaveBeenCalledTimes(expected.submitCallCount);
      expect(instance.submitted).toBe(expected.submitted);
      expect(instance.showDone).toBe(expected.showDone);
    });
  });

  describe('render', () => {
    it('renders the disclosure dialog before the recipient agrees', async () => {
      const {page} = await loadInstance();
      await page.waitForChanges();

      const expected = 1;

      expect(page.root.querySelectorAll('verdocs-disclosure-dialog').length).toBe(expected);
    });

    it('hides the finish button after submission', async () => {
      const {page, instance} = await loadSigningView();

      instance.toolbarStyle = 'menu';
      instance.submitted = true;
      await page.waitForChanges();

      const expected = 0;

      expect(page.root.querySelectorAll('verdocs-button').length).toBe(expected);
    });

    it('hides the sign footer after submission', async () => {
      const {page, instance} = await loadSigningView();

      instance.submitted = true;
      await page.waitForChanges();

      const expected = 0;

      expect(page.root.querySelectorAll('verdocs-sign-footer').length).toBe(expected);
    });
  });
});
