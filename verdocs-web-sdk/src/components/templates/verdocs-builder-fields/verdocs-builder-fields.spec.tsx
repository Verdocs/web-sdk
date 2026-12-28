import {getTemplate} from '@verdocs/js-sdk';
import {newSpecPage} from '@stencil/core/testing';
import {VerdocsBuilderFields} from './verdocs-builder-fields';
import {Store} from '../../../utils/Datastore';
import {drawRecipientField} from '../../../utils/RecipientFields';
import {getFieldId} from '../../../utils/utils';

const template = {
  id: 'T1',
  roles: [
    {name: 'Taxpayer', sequence: 2, type: 'signer'},
    {name: 'Preparer', sequence: 1, type: 'signer'},
  ],
  documents: [],
  fields: [],
};

describe('verdocs-builder-fields', () => {
  afterEach(() => jest.restoreAllMocks());

  it('renders without crashing', async () => {
    const page = await newSpecPage({
      components: [VerdocsBuilderFields],
      html: '<verdocs-builder-fields></verdocs-builder-fields>',
    });
    expect(page.root).toBeTruthy();
  });

  it('uses the first role when the template is already cached', async () => {
    // A cached template arrives synchronously, before the first render.
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback(template);
      return 'listener';
    });

    const page = await newSpecPage({
      components: [VerdocsBuilderFields],
      html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>',
    });
    const builder = page.rootInstance as VerdocsBuilderFields;
    (page.doc as any).elementsFromPoint = () => [];

    expect(builder.paletteRoleName()).toEqual('Preparer');

    builder.startPaletteDrag({clientX: 0, clientY: 0, preventDefault: () => {}} as any, 'textbox');
    expect(builder.showMustSelectRole).toBeFalsy();
    expect(builder.paletteDrag?.roleName).toEqual('Preparer');
    builder.endPaletteDrag();

    builder.selectedRoleName = 'Taxpayer';
    expect(builder.paletteRoleName()).toEqual('Taxpayer');

    builder.template = {...template, roles: [template.roles[1]]} as any;
    expect(builder.paletteRoleName()).toEqual('Preparer');
  });

  it('reloads a cached template so roles added elsewhere appear', async () => {
    const cached = {...template, roles: [template.roles[1]]};
    (getTemplate as jest.Mock).mockResolvedValueOnce(template);
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, getter: any, forceReload, callback: any) => {
      callback(cached);
      if (forceReload) {
        getter().then(callback);
      }
      return 'listener';
    });

    const page = await newSpecPage({
      components: [VerdocsBuilderFields],
      html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>',
    });
    await page.waitForChanges();

    expect(page.rootInstance.sortedRoles().map((role: any) => role.name)).toEqual(['Preparer', 'Taxpayer']);
  });

  it('stops listening when removed and listens again when reattached', async () => {
    const subscribe = jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback(template);
      return `listener-${subscribe.mock.calls.length}`;
    });
    const delListener = jest.spyOn(Store.store, 'delListener');

    const page = await newSpecPage({
      components: [VerdocsBuilderFields],
      html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>',
    });
    const el = page.root;

    el.remove();
    await page.waitForChanges();
    expect(delListener).toHaveBeenCalledWith('listener-1');

    page.body.appendChild(el);
    await page.waitForChanges();
    expect(subscribe).toHaveBeenCalledTimes(2);
  });

  it('draws each field in its recipient color with its label and badges', async () => {
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback(template);
      return 'listener';
    });
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});
    const builder = page.rootInstance as VerdocsBuilderFields;
    const el = page.doc.createElement('verdocs-field-textbox');
    const base = {name: 'f1', role_name: 'Preparer', type: 'textbox', required: true, readonly: true, label: '<img src=x>', placeholder: 'Hint'} as any;

    builder.decorateField(el, base);
    const face = el.querySelector('.vb-face');
    expect(el.classList.contains('vb-field')).toBe(true);
    expect(el.style.getPropertyValue('--vb-color')).toEqual('var(--verdocs-recipient-2)');
    expect(face.querySelector('.vb-label').textContent).toEqual('<img src=x>');
    expect(face.querySelector('img')).toBeNull();
    expect(face.querySelector('.vb-req')).not.toBeNull();
    expect(face.querySelector('.vb-badges i')).not.toBeNull();

    builder.decorateField(el, {...base, label: null, required: false, readonly: false});
    expect(el.querySelectorAll('.vb-face').length).toEqual(1);
    expect(el.querySelector('.vb-label').textContent).toEqual('Hint');
    expect(el.querySelector('.vb-req')).toBeNull();
    expect(el.querySelector('.vb-badges')).toBeNull();

    builder.decorateField(el, {...base, label: null, placeholder: null, type: 'date'});
    expect(el.querySelector('.vb-label').textContent).toEqual('Date');

    const box = page.doc.createElement('verdocs-field-checkbox');
    builder.decorateField(box, {...base, type: 'checkbox'});
    expect(box.querySelector('.vb-label')).toBeNull();
  });

  it('repeats recipient colors after eight', async () => {
    const roles = Array.from({length: 9}, (_, i) => ({name: `R${i + 1}`, sequence: i + 1, type: 'signer'}));
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback({...template, roles});
      return 'listener';
    });
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});
    const builder = page.rootInstance as VerdocsBuilderFields;
    expect([builder.roleNumber('R1'), builder.roleNumber('R8'), builder.roleNumber('R9')]).toEqual([1, 8, 1]);
    expect(builder.roleColor('R3')).toEqual('var(--verdocs-recipient-3)');
  });

  describe('Inspector', () => {
    const radio = (name: string, extra = {}) => ({name, role_name: 'Preparer', type: 'radio', group: 'filing', default: 'false', page: 1, ...extra});
    const inspectorTemplate = {
      ...template,
      fields: [
        {name: 'name', role_name: 'Preparer', type: 'textbox', label: 'Client name', page: 1, required: true, readonly: false},
        radio('single', {default: 'true'}),
        radio('joint'),
        radio('other-role', {role_name: 'Taxpayer', default: 'true'}),
        {name: 'state', role_name: 'Preparer', type: 'dropdown', page: 1, options: [{id: 'oh', label: 'Ohio'}]},
        {name: 'agree', role_name: 'Preparer', type: 'checkbox', page: 1},
        {name: 'when', role_name: 'Preparer', type: 'timestamp', page: 1},
        {name: 'sig', role_name: 'Preparer', type: 'signature', page: 1},
        {name: 'start', role_name: 'Preparer', type: 'date', page: 1},
        {name: 'proof', role_name: 'Preparer', type: 'attachment', page: 1},
      ],
    };

    const renderBuilder = async () => {
      jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
        callback(inspectorTemplate);
        return 'listener';
      });
      const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});
      const builder = page.rootInstance as VerdocsBuilderFields;
      const saveField = jest.spyOn(builder, 'saveField').mockResolvedValue(undefined);
      return {page, builder, saveField};
    };

    it('heads with a tile in the recipient color, the name, and the type and recipient', async () => {
      const {page, builder} = await renderBuilder();
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      const head = page.root.querySelector('.insp-head') as HTMLElement;
      expect(head.style.getPropertyValue('--vb-color')).toEqual(builder.roleColor('Preparer'));
      expect(head.querySelector('.insp-tile svg')).toBeTruthy();
      expect(head.querySelector('.insp-title').textContent).toEqual('Client name');
      expect(head.querySelector('.insp-title').classList.contains('mono')).toBe(false);
      expect(head.querySelector('.insp-sub').textContent).toEqual('Text box · Preparer');

      builder.selectedFieldName = 'state';
      await page.waitForChanges();
      expect(page.root.querySelector('.insp-title').classList.contains('mono')).toBe(true);
    });

    it('checks a new API name before saving it', async () => {
      const {builder, saveField} = await renderBuilder();
      const field = builder.findField('name');

      await builder.saveFieldName(field, 'joint');
      expect(builder.nameError).toContain('already exists');
      await builder.saveFieldName(field, '   ');
      expect(builder.nameError).toEqual('Enter a field name.');
      await builder.saveFieldName(field, 'name');
      expect(builder.nameError).toEqual('');
      expect(saveField).not.toHaveBeenCalled();

      builder.selectedFieldName = 'name';
      await builder.saveFieldName(field, 'client-name');
      expect(saveField).toHaveBeenCalledWith('name', {name: 'client-name'});
      // saveField is mocked, so the rename never lands and the selection goes back.
      expect(builder.selectedFieldName).toEqual('name');
    });

    it('clears the other pre-selected radio in the same group and recipient', async () => {
      const {builder, saveField} = await renderBuilder();

      await builder.savePreselected(builder.findField('joint'), 'joint');
      expect(saveField.mock.calls).toEqual([
        ['joint', {default: 'true'}],
        ['single', {default: 'false'}],
      ]);
    });

    it('offers the text formats signing checks, keeping one set elsewhere', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      const select = page.root.querySelector('select[name="validator"]') as any;
      const formatValues = () => [...page.root.querySelectorAll('select[name="validator"] option')].map((option: any) => option.getAttribute('value') ?? option.value);
      const known = ['', 'email', 'phone', 'url', 'postal_code', 'number', 'date', 'ssn', 'pattern'];
      expect(formatValues()).toEqual(known);
      select.value = 'email';
      select.dispatchEvent(new (page.win as any).Event('change'));
      expect(saveField).toHaveBeenCalledWith('name', {validator: 'email'});

      builder.template = {...builder.template, fields: [{...builder.findField('name'), validator: 'custom_thing'}]} as any;
      await page.waitForChanges();
      expect(formatValues()).toEqual([...known, 'custom_thing']);
    });

    it('saves a pattern only once it compiles, and clears it when another format is picked', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      const change = (selector: string, value: string) => {
        const el = page.root.querySelector(selector) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('change'));
      };

      change('select[name="validator"]', 'pattern');
      await page.waitForChanges();
      change('input[name="validation_pattern"]', '(unclosed');
      await page.waitForChanges();
      expect(saveField).not.toHaveBeenCalled();
      expect(page.root.querySelector('.insp-error')).toBeTruthy();

      change('input[name="validation_pattern"]', 'HO-\\d{4}');
      expect(saveField).toHaveBeenCalledWith('name', {config: {type: 'textbox', validation: {pattern: 'HO-\\d{4}'}}});

      builder.template = {...builder.template, fields: [{...builder.findField('name'), config: {type: 'textbox', validation: {pattern: 'HO-\\d{4}'}}}]} as any;
      await page.waitForChanges();
      change('select[name="validator"]', 'email');
      expect(saveField).toHaveBeenLastCalledWith('name', {validator: 'email', config: null});
    });

    it('saves a number style, and clears it when another format is picked', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.template = {...builder.template, fields: [{...builder.findField('name'), validator: 'number'}]} as any;
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      const change = (selector: string, value: string) => {
        const el = page.root.querySelector(selector) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('change'));
      };

      change('select[name="number_style"]', 'currency');
      expect(saveField).toHaveBeenLastCalledWith('name', {config: {type: 'textbox', number: {style: 'currency', currency: 'USD'}}});

      builder.template = {
        ...builder.template,
        fields: [{...builder.findField('name'), validator: 'number', config: {type: 'textbox', number: {style: 'currency', currency: 'USD'}}}],
      } as any;
      await page.waitForChanges();
      change('select[name="validator"]', 'email');
      expect(saveField).toHaveBeenLastCalledWith('name', {validator: 'email', config: null});
    });

    it('saves a character limit and letter case', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      const limit = page.root.querySelector('input[name="max_length"]') as any;
      limit.value = '12';
      limit.dispatchEvent(new (page.win as any).Event('change'));
      expect(saveField).toHaveBeenCalledWith('name', {config: {type: 'textbox', max_length: 12}});
      limit.value = '';
      limit.dispatchEvent(new (page.win as any).Event('change'));
      expect(saveField).toHaveBeenLastCalledWith('name', {config: null});

      const textCase = page.root.querySelector('select[name="text_case"]') as any;
      textCase.value = 'upper';
      textCase.dispatchEvent(new (page.win as any).Event('change'));
      expect(saveField).toHaveBeenLastCalledWith('name', {config: {type: 'textbox', text_case: 'upper'}});
    });

    it('keeps Fit empty until its settings differ from the defaults', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      builder.openSections = {fit: true};
      await page.waitForChanges();

      const slide = (name: string, value: string) => {
        const el = page.root.querySelector(`input[name="${name}"]`) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('input'));
        el.dispatchEvent(new (page.win as any).Event('change'));
      };

      slide('min_font_size', '8');
      expect(saveField).toHaveBeenLastCalledWith('name', {config: {type: 'textbox', fit: {min_font_size: 8}}});
      await page.waitForChanges();
      slide('min_font_size', '11');
      expect(saveField).toHaveBeenLastCalledWith('name', {config: null});
    });

    it("saves each type's stamping choices into its own config", async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.inspectorOpen = true;
      const choose = async (fieldName: string, setting: string, index: number) => {
        builder.selectedFieldName = fieldName;
        await page.waitForChanges();
        (page.root.querySelectorAll(`.insp-seg[data-name="${setting}"] button`)[index] as any).click();
      };

      await choose('agree', 'image', 1);
      expect(saveField).toHaveBeenLastCalledWith('agree', {config: {type: 'checkbox', image: 'x'}});
      await choose('when', 'include_time', 1);
      expect(saveField).toHaveBeenLastCalledWith('when', {config: {type: 'timestamp', include_time: false}});
      await choose('state', 'stamp', 0);
      expect(saveField).toHaveBeenLastCalledWith('state', {config: {type: 'dropdown', stamp: 'label'}});

      builder.selectedFieldName = 'sig';
      await page.waitForChanges();
      (page.root.querySelector('.insp-colb [role="switch"]') as any).click();
      expect(saveField).toHaveBeenLastCalledWith('sig', {config: {type: 'signature', stamp: {hash: false}}});
    });

    it('saves date limits and attachment rules', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.inspectorOpen = true;
      const pick = (setting: string, index: number) => (page.root.querySelectorAll(`.insp-seg[data-name="${setting}"] button`)[index] as any).click();
      const change = (selector: string, value: string) => {
        const el = page.root.querySelector(selector) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('change'));
      };

      builder.selectedFieldName = 'start';
      await page.waitForChanges();
      pick('allowed', 2);
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', allowed: 'future'}});
      pick('allowed', 3);
      await page.waitForChanges();
      change('select[name="max_kind"]', 'today');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', allowed: 'past'}});
      change('select[name="min_kind"]', 'relative');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', min: 'today-30d'}});

      builder.selectedFieldName = 'proof';
      await page.waitForChanges();
      change('input[name="accept"]', '.pdf, nope');
      await page.waitForChanges();
      expect(page.root.querySelector('.insp-error')).toBeTruthy();
      expect(saveField).not.toHaveBeenCalledWith('proof', expect.anything());
      change('input[name="accept"]', '.pdf, image/*');
      expect(saveField).toHaveBeenLastCalledWith('proof', {config: {type: 'attachment', accept: ['.pdf', 'image/*']}});
      change('input[name="max_size_mb"]', '40');
      expect(saveField).toHaveBeenLastCalledWith('proof', {config: {type: 'attachment', max_size_mb: 25}});
    });

    it('edits date limits, the starting date, and formats', async () => {
      const {page, builder, saveField} = await renderBuilder();
      const configure = async (config: Record<string, unknown>) => {
        builder.template = {...builder.template, fields: builder.template.fields.map(f => (f.name === 'start' ? {...f, config: {type: 'date', ...config}} : f))} as any;
        await page.waitForChanges();
      };
      const change = (selector: string, value: string) => {
        const el = page.root.querySelector(selector) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('change'));
      };
      builder.inspectorOpen = true;
      builder.selectedFieldName = 'start';

      // Older SDKs only understand today as allowed past or future
      await configure({allowed: 'past', min: '2026-01-01'});
      change('input[name="min"]', '2025-01-01');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', allowed: 'past', min: '2025-01-01'}});
      change('select[name="max_kind"]', 'relative');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', min: '2026-01-01', max: 'today+30d'}});

      await configure({max: 'today-18y'});
      expect((page.root.querySelector('input[name="max_amount"]') as any).value).toEqual('18');
      change('input[name="max_amount"]', '21');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', max: 'today-21y'}});
      change('select[name="max_unit"]', 'm');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', max: 'today-18m'}});
      change('select[name="max_direction"]', '+');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', max: 'today+18y'}});

      (page.root.querySelectorAll('.insp-seg[data-name="starts_today"] button')[2] as any).click();
      expect(saveField).toHaveBeenLastCalledWith('start', {default: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/), config: {type: 'date', max: 'today-18y'}});
      change('select[name="format"]', 'MMMM d, yyyy');
      expect(saveField).toHaveBeenLastCalledWith('start', {config: {type: 'date', max: 'today-18y', format: 'MMMM d, yyyy'}});

      builder.selectedFieldName = 'when';
      await page.waitForChanges();
      change('select[name="format"]', 'MM/dd/yyyy');
      expect(saveField).toHaveBeenLastCalledWith('when', {config: {type: 'timestamp', format: 'MM/dd/yyyy'}});
    });

    it('keeps typed positions on the page and sizes no smaller than dragging allows', async () => {
      const {page, builder, saveField} = await renderBuilder();
      builder.template = {...builder.template, fields: [{...builder.findField('name'), x: 100, y: 600, width: 150, height: 15}]} as any;
      builder.selectedFieldName = 'name';
      builder.inspectorOpen = true;
      builder.openSections = {position: true};
      await page.waitForChanges();

      const change = (name: string, value: string) => {
        const el = page.root.querySelector(`input[name="${name}"]`) as any;
        el.value = value;
        el.dispatchEvent(new (page.win as any).Event('change'));
        return el.value;
      };

      expect(change('width', '5')).toEqual('30');
      expect(saveField).toHaveBeenLastCalledWith('name', {width: 30}, expect.objectContaining({x: 100, y: 600}));
      expect(change('y', '9999')).toEqual('777');
      expect(saveField).toHaveBeenLastCalledWith('name', {y: 777}, expect.anything());
      expect(change('height', '24')).toEqual('24');
      expect(saveField).toHaveBeenLastCalledWith('name', {height: 24, multiline: true}, expect.anything());
    });

    it('saves options without blank rows, filling a missing ID from the label', async () => {
      const {builder, saveField} = await renderBuilder();

      builder.saveOptions(builder.findField('state'), [
        {id: 'oh', label: 'Ohio'},
        {id: '', label: 'New York'},
        {id: '', label: ''},
      ]);
      expect(saveField).toHaveBeenCalledWith('state', {
        options: [
          {id: 'oh', label: 'Ohio'},
          {id: 'new-york', label: 'New York'},
        ],
      });
    });

    it('puts corner handles on a selected field that resizes', async () => {
      const {page, builder} = await renderBuilder();
      for (const name of ['name', 'state']) {
        const el = page.doc.createElement('div');
        el.id = `verdocs-doc-fld-${name}`;
        if (name === 'name') {
          el.appendChild(page.doc.createElement('div')).className = 'edge-right';
        }
        page.root.appendChild(el);
      }

      builder.selectField('name');
      const corners = [...page.root.querySelectorAll('#verdocs-doc-fld-name > .vb-corner')].map((corner: any) => corner.className);
      expect(corners).toEqual(['edge-top edge-left vb-corner', 'edge-top edge-right vb-corner', 'edge-bottom edge-left vb-corner', 'edge-bottom edge-right vb-corner']);

      builder.selectField('state');
      expect(page.root.querySelectorAll('.vb-corner').length).toEqual(0);
    });

    it('turns Read-only off when Required goes on, and the reverse', async () => {
      const {builder, saveField} = await renderBuilder();

      builder.toggleRequired({name: 'a', required: false, readonly: true} as any);
      builder.toggleReadonly({name: 'b', required: true, readonly: false} as any);
      expect(saveField.mock.calls).toEqual([
        ['a', {required: true, readonly: false}],
        ['b', {readonly: true, required: false}],
      ]);
    });
  });

  describe('Radio groups', () => {
    const option = (name: string, extra = {}) => ({name, role_name: 'Preparer', type: 'radio', group: 'filing', default: 'false', page: 1, x: 50, height: 14, ...extra});
    const groupTemplate = {
      ...template,
      fields: [
        option('joint', {y: 620}),
        option('single', {y: 700, default: 'true'}),
        option('separate', {y: 500, x: 60}),
        option('spouse-single', {role_name: 'Taxpayer', y: 650}),
        option('other', {group: 'other', y: 300}),
        option('loose', {group: null, y: 100}),
      ],
    };

    const renderGroups = async () => {
      jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
        callback(groupTemplate);
        return 'listener';
      });
      const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});
      const builder = page.rootInstance as VerdocsBuilderFields;
      const saveField = jest.spyOn(builder, 'saveField').mockResolvedValue(undefined);
      const addField = jest.spyOn(builder, 'addField').mockResolvedValue(undefined);
      return {page, builder, saveField, addField};
    };

    const names = (fields: any[]) => fields.map(field => field.name);

    it('groups radios by group and recipient, top to bottom', async () => {
      const {builder} = await renderGroups();
      expect(names(builder.groupMembers(builder.findField('joint')))).toEqual(['single', 'joint', 'separate']);
      expect(names(builder.groupMembers(builder.findField('loose')))).toEqual(['loose']);
    });

    it('applies group settings to every option', async () => {
      const {builder, saveField} = await renderGroups();
      await builder.toggleRequired(builder.findField('joint'));
      expect(saveField.mock.calls).toEqual([
        ['single', {required: true, readonly: false}],
        ['joint', {required: true, readonly: false}],
        ['separate', {required: true, readonly: false}],
      ]);
    });

    it('shows unselected options on the PDF for the whole group', async () => {
      const {page, builder, saveField} = await renderGroups();
      builder.selectedFieldName = 'joint';
      builder.inspectorOpen = true;
      await page.waitForChanges();

      (page.root.querySelectorAll('.insp-seg[data-name="stamp_unselected"] button')[0] as any).click();
      await page.waitForChanges();
      expect(saveField.mock.calls.map(([name]) => name)).toEqual(['single', 'joint', 'separate']);
      expect(saveField).toHaveBeenLastCalledWith('separate', {config: {type: 'radio', stamp_unselected: true}});
    });

    it('adds the next option under the last one, giving a loose radio a group first', async () => {
      const {builder, saveField, addField} = await renderGroups();

      await builder.addOption(builder.findField('joint'));
      expect(addField.mock.calls[0][0]).toMatchObject({group: 'filing', role_name: 'Preparer', page: 1, x: 60, y: 480, default: 'false', label: null});

      await builder.addOption(builder.findField('loose'));
      expect(saveField).toHaveBeenCalledWith('loose', {group: 'choice1'});
      expect(addField.mock.calls[1][0]).toMatchObject({group: 'choice1', y: 80});
    });

    it('renames a group, letting a loose radio join one but not merging two', async () => {
      const {builder, saveField} = await renderGroups();

      await builder.saveGroupName(builder.findField('joint'), 'other');
      expect(builder.groupError).toBeTruthy();
      expect(saveField).not.toHaveBeenCalled();

      await builder.saveGroupName(builder.findField('joint'), 'Filing Status');
      expect(saveField.mock.calls.map(call => call[1])).toEqual([{group: 'filingstatus'}, {group: 'filingstatus'}, {group: 'filingstatus'}]);

      saveField.mockClear();
      await builder.saveGroupName(builder.findField('loose'), 'other');
      expect(saveField.mock.calls).toEqual([['loose', {group: 'other'}]]);
    });

    it('lines options up on their left edges and spaces them evenly', async () => {
      const {builder, saveField} = await renderGroups();

      await builder.arrangeGroup(builder.findField('joint'), 'align');
      expect(saveField.mock.calls.map(call => call.slice(0, 2))).toEqual([['separate', {x: 50, y: 500}]]);

      saveField.mockClear();
      await builder.arrangeGroup(builder.findField('joint'), 'space');
      expect(saveField.mock.calls.map(call => call.slice(0, 2))).toEqual([['joint', {x: 50, y: 600}]]);
    });

    it('draws the selected group with its order and a button to add an option', async () => {
      const {page, builder, addField} = await renderGroups();
      const layer = page.doc.createElement('div');
      page.root.appendChild(layer);
      for (const field of groupTemplate.fields) {
        const el = page.doc.createElement('div');
        el.id = getFieldId(field as any);
        el.setAttribute('fieldname', field.name);
        el.appendChild(page.doc.createElement('span')).className = 'vb-face';
        layer.appendChild(el);
      }
      const fieldEl = (name: string) => page.doc.getElementById(`verdocs-doc-fld-${name}`);

      builder.selectField('joint');
      expect(fieldEl('joint').classList.contains('verdocs-field-selected')).toBe(true);
      expect(['single', 'separate', 'spouse-single'].map(name => fieldEl(name).classList.contains('vb-group-member'))).toEqual([true, true, false]);
      expect(['single', 'joint', 'separate'].map(name => fieldEl(name).querySelector('.vb-order')?.textContent)).toEqual(['1', '2', '3']);

      (layer.querySelector('.vb-add-option') as HTMLElement).click();
      expect(addField).toHaveBeenCalledTimes(1);

      builder.selectField('loose');
      expect(page.root.querySelectorAll('.vb-group-member').length).toEqual(0);
      expect(page.root.querySelectorAll('.vb-order').length).toEqual(1);
    });
  });

  it('opens on the whole page and draws pages at the zoom a person picks', async () => {
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback({...template, documents: [{id: 'D1', pages: 1, page_sizes: {1: {width: 612, height: 792}}}]});
      return 'listener';
    });
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});
    const builder = page.rootInstance as VerdocsBuilderFields;
    const width = () => (page.root.querySelector('verdocs-template-document-page') as any).style.width;

    expect(width()).toContain('100cqh');
    builder.setZoom(75);
    await page.waitForChanges();
    expect(width()).toEqual('min(100%, 459px)');
    expect(page.win.localStorage.getItem('verdocs-builder-zoom')).toEqual('75');

    builder.setZoom('width');
    await page.waitForChanges();
    expect(width()).toEqual('');
    page.win.localStorage.removeItem('verdocs-builder-zoom');
  });

  it('loads its pages from its own endpoint', async () => {
    jest.spyOn(Store, 'subscribe').mockImplementation((_table, _row, _getter, _force, callback: any) => {
      callback({...template, documents: [{id: 'D1', pages: 1, page_sizes: {1: {width: 612, height: 792}}}]});
      return 'listener';
    });
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields template-id="T1"></verdocs-builder-fields>'});

    expect((page.root.querySelector('verdocs-template-document-page') as any).endpoint).toBe(page.rootInstance.endpoint);
  });

  it('switches contrast with its prop', async () => {
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields contrast="high"></verdocs-builder-fields>'});
    const contrastClasses = () => page.root.className.split(' ').filter(name => name.startsWith('contrast-'));
    expect(contrastClasses()).toEqual(['contrast-high']);

    page.root.contrast = 'normal';
    await page.waitForChanges();
    expect(contrastClasses()).toEqual(['contrast-normal']);

    page.root.contrast = 'auto';
    await page.waitForChanges();
    expect(contrastClasses()).toEqual([]);
  });

  it('shows the recipient number once per radio group', async () => {
    const page = await newSpecPage({components: [VerdocsBuilderFields], html: '<verdocs-builder-fields></verdocs-builder-fields>'});
    const fields = [
      {name: 'r1', type: 'radio', group: 'filing', role_name: 'Spouse'},
      {name: 'r2', type: 'radio', group: 'filing', role_name: 'Spouse'},
      {name: 'note', type: 'textbox', role_name: 'Spouse'},
    ] as any[];
    const draw = (field: any) => {
      const el = page.doc.createElement('div');
      drawRecipientField(el, field, {roles: [{name: 'Taxpayer'}, {name: 'Spouse'}], fields} as any);
      return el.querySelector('.vb-marker')?.textContent ?? null;
    };

    expect(fields.map(draw)).toEqual(['2', null, '2']);
  });
});
