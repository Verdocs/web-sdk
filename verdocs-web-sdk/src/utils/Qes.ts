import {TCertificateState, VerdocsEndpoint} from '@verdocs/js-sdk';

// TODO: These mirror @verdocs/js-sdk's unreleased QES additions in ../hub/packages/js-sdk ( 
//  getQesState, and IRecipient.signature_level). Once the web-sdk depends on that release, import them from

export type ERecipientSignatureLevel = 'qualified' | 'advanced' | 'simple';

/**
 * Get where the signer stands in the envelope's QES phase, or null if they aren't a 'qualified' recipient.
 */
export const getQesState = (endpoint: VerdocsEndpoint) =>
  endpoint.api //
    .get<{qes_state: TCertificateState | null}>('/v2/sign/qes/state')
    .then(r => r.data);