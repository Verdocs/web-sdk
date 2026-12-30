import { newSpecPage } from '@stencil/core/testing';
import { VerdocsFieldSignature } from '../../fields/verdocs-field-signature/verdocs-field-signature';
import { VerdocsFieldTextbox } from '../../fields/verdocs-field-textbox/verdocs-field-textbox';
import { VerdocsFieldInitial } from '../../fields/verdocs-field-initial/verdocs-field-initial';
import { VerdocsFieldDate } from '../../fields/verdocs-field-date/verdocs-field-date';
import { VerdocsTemplateDocumentPage } from './verdocs-template-document-page';
import { Store } from '../../../utils/Datastore';

const types = ['textbox', 'textarea', 'date', 'initial', 'signature'];
const fields = types.map(type => ({ name: type, type, document_id: 'D1', page: 1, x: 10, y: 20, width: 100, height: 20 }));

const createEndpoint = () => ({ api: { get: jest.fn().mockResolvedValue({ data: 'page.png' }), patch: jest.fn().mockResolvedValue({ data: {} }) } });

describe('verdocs-template-document-page', () => {
  beforeEach(() => {
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback({ id: 'T1', fields });
      return 'listener';
    });
  });

  afterEach(() => jest.restoreAllMocks());

  it('renders without crashing', async () => {
    const page = await newSpecPage({
      components: [VerdocsTemplateDocumentPage],
      html: '<verdocs-template-document-page></verdocs-template-document-page>',
    });
    expect(page.root).toBeTruthy();
  });

  it('loads its image from its endpoint and hands the endpoint to resizable fields', async () => {
    const endpoint = createEndpoint();
    const page = await newSpecPage({ components: [VerdocsTemplateDocumentPage], html: '<div></div>' });
    const el = page.doc.createElement('verdocs-template-document-page') as any;
    Object.assign(el, { endpoint, templateId: 'T1', documentId: 'D1', layers: [{ name: 'controls', type: 'div' }] });
    page.body.appendChild(el);
    await page.waitForChanges();

    expect(endpoint.api.get).toHaveBeenCalledTimes(1);
    types.forEach(type => expect(el.querySelector(`verdocs-field-${type}`).endpoint).toBe(endpoint));
  });

  it.each([
    ['textbox', VerdocsFieldTextbox],
    ['date', VerdocsFieldDate],
    ['initial', VerdocsFieldInitial],
    ['signature', VerdocsFieldSignature],
  ])('saves a %s resize through the field endpoint', async (type, component) => {
    jest.spyOn(Store, 'getTemplate').mockResolvedValue({ id: 'T1', fields } as any);
    jest.spyOn(Store, 'updateTemplate').mockImplementation((_id, template) => template);
    const endpoint = createEndpoint();
    const page = await newSpecPage({ components: [component as any], html: `<verdocs-field-${type} sourceid="T1" fieldname="${type}"></verdocs-field-${type}>` });
    (page.root as any).endpoint = endpoint;

    const target = { style: { width: '120px', height: '20px', left: '10px', bottom: '20px' }, dataset: { originalLeft: '10', originalBottom: '20' } };
    await page.rootInstance.handleResizeEnd({ target });

    expect(endpoint.api.patch).toHaveBeenCalledWith(`/v2/fields/T1/${type}`, expect.objectContaining({ width: 120, height: 20 }));
  });
});
