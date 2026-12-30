import interact from 'interactjs';
import IMask, {InputMask} from 'imask';
import {ResizeEvent} from '@interactjs/actions/resize/plugin';
import {IEnvelopeField, ITemplate, ITemplateField, updateField, VerdocsEndpoint} from '@verdocs/js-sdk';
import {formatFieldNumber, getFieldFormatProblem, parseFieldNumber, TFieldFormatProblem} from '@verdocs/js-sdk';
import {Component, h, Host, Element, Prop, Method, Event, EventEmitter, Fragment, State, Listen, Watch} from '@stencil/core';
import {FORMAT_MESSAGES} from '../../../utils/FieldFormats';
import {snapToFields} from '../../../utils/SnapToFields';
import {SettingsIcon} from '../../../utils/Icons';
import {Store} from '../../../utils/Datastore';

const textConfig = (field: IEnvelopeField | ITemplateField | null | undefined) =>
  field?.config?.type === 'textbox' || field?.config?.type === 'textarea' ? field.config : undefined;

const applyCase = (value: string, textCase: string | null | undefined) => (textCase === 'upper' ? value.toUpperCase() : textCase === 'lower' ? value.toLowerCase() : value);

/**
 * Display a simple 1-line text input field.
 */
@Component({
  tag: 'verdocs-field-textbox',
  styleUrl: 'verdocs-field-textbox.scss',
  shadow: false,
})
export class VerdocsFieldTextbox {
  @Element() el: HTMLElement;
  private inputEl: HTMLInputElement | HTMLTextAreaElement;
  private mask?: InputMask<any>;

  /**
   * The endpoint to use to communicate with Verdocs. If not set, the default endpoint will be used.
   * This component self-manages its resize behavior when in edit-template mode, and uses this endpoint
   * to save changes.
   */
  @Prop() endpoint: VerdocsEndpoint = VerdocsEndpoint.getDefault();

  /**
   * Fields may be attached to templates or envelopes, but only template fields may be edited.
   */
  @Prop({reflect: true}) source: 'template' | 'envelope' = 'template';

  /**
   * The source template or envelope ID the field is found in.
   */
  @Prop({reflect: true}) sourceid: string = '';

  /**
   * The name of the field to display.
   */
  @Prop({reflect: true}) fieldname: string = '';

  /**
   * Override the field's settings. This is intended to be used during signing when fields are being
   * mutated.
   */
  @Prop() field: IEnvelopeField | null | undefined = null;

  /**
   * If set to true, it will force interact to unset the el, resulting in no dragging the field.
   */
  @Prop({reflect: true}) isPreview?: boolean;

  /**
   * If set, overrides the field's settings object. Primarily used to support "preview" modes where all fields are disabled.
   */
  @Prop({reflect: true}) disabled?: boolean = false;

  /**
   * If set, overrides the field's settings object. Primarily used to support "preview" modes where all fields are disabled.
   */
  @Prop({reflect: true}) multiline?: boolean = false;

  /**
   * If set, a settings icon will be displayed on hover. The settings shown allow the field's recipient and other settings to be
   * changed, so it should typically only be enabled in the Builder.
   */
  @Prop({reflect: true}) editable?: boolean = false;

  /**
   * If set, the field may be dragged to a new location. This should only be enabled in the Builder, or for self-placed fields.
   */
  @Prop({reflect: true}) moveable?: boolean = false;

  /**
   * If set, the field is considered "done" and is drawn in a display-final-value state.
   */
  @Prop({reflect: true}) done?: boolean = false;

  /**
   * If set, the field will be be scaled horizontally by this factor.
   */
  @Prop({reflect: true}) xscale?: number = 1;

  /**
   * If set, the field will be be scaled vertically by this factor.
   */
  @Prop({reflect: true}) yscale?: number = 1;

  /**
   * The page the field is on
   */
  @Prop({reflect: true}) pagenumber?: number = 1;

  /**
   * Event fired when the field's settings are changed.
   */
  @Event({composed: true}) settingsChanged: EventEmitter<{fieldName: string; field: ITemplateField}>;

  /**
   * Event fired when the field is deleted.
   */
  @Event({composed: true}) deleted: EventEmitter<{fieldName: string}>;

  @State() showingProperties?: boolean = false;
  @State() focused = false;
  @State() problem: TFieldFormatProblem | null = null;

  @Listen('blur', {capture: true})
  handleBlur() {
    this.focused = false;
  }

  @Method()
  async focusField() {
    this.inputEl.focus();
    this.focused = true;
  }

  @Method()
  async showSettingsPanel() {
    const settingsPanel = document.getElementById(`verdocs-settings-panel-${this.fieldname}`) as any;
    if (settingsPanel && settingsPanel.showPanel) {
      settingsPanel.showPanel();
    }
  }

  @Method()
  async hideSettingsPanel() {
    const settingsPanel = document.getElementById(`verdocs-settings-panel-${this.fieldname}`) as any;
    if (settingsPanel && settingsPanel.hidePanel) {
      settingsPanel.hidePanel();
    }
    this.showingProperties = false;
  }

  @Watch('editable')
  onEditableChanged(newVal: boolean, oldVal: boolean) {
    // When transitioning out of editable mode (e.g., builder -> preview tab), clear interact bindings
    if (oldVal && !newVal) {
      interact(this.el).unset();
    }
  }

  disconnectedCallback() {
    // Clear any interact.js drag/resize bindings so they don't leak if the DOM element is reused elsewhere
    interact(this.el).unset();
    this.mask?.destroy();
    this.mask = undefined;
  }

  componentDidRender() {
    interact.dynamicDrop(true);

    const {field} = Store.getField(this.source, this.sourceid, this.fieldname, this.field);
    const config = textConfig(field);
    const masked = !this.editable && this.source === 'envelope' && !!config?.input_mask && this.inputEl instanceof HTMLInputElement;
    if (masked && !this.mask) {
      // Our masks mark each typed character with "_". IMask reads "*" as any character and has its own meaning for a few others.
      const pattern = [...config.input_mask].map(char => (char === '_' ? '*' : /[0a*[\]{}`\\]/.test(char) ? `\\${char}` : char)).join('');
      this.mask = IMask(this.inputEl as HTMLInputElement, {mask: pattern, prepareChar: (char: string) => applyCase(char, config.text_case)});
      this.mask.on('accept', () => this.checkFormat(false));
    } else if (!masked && this.mask) {
      this.mask.destroy();
      this.mask = undefined;
    }

    if (this.editable) {
      interact(this.el).resizable({
        edges: {
          top: '.edge-top',
          left: '.edge-left',
          bottom: '.edge-bottom',
          right: '.edge-right',
        },
        modifiers: [
          snapToFields(this.el),
          interact.modifiers.restrictSize({
            min: {width: 30, height: 10},
          }),
        ],
        listeners: {
          start: this.handleResizeStart.bind(this),
          move: this.handleResize.bind(this),
          end: this.handleResizeEnd.bind(this),
        },
      });
    }
  }

  handleResizeStart(e: ResizeEvent) {
    e.preventDefault();
    e.stopPropagation();
    e.target.dataset.originalBottom = e.target.style.bottom;
    e.target.dataset.originalLeft = e.target.style.left;
  }

  handleResize(e: any) {
    let {width, height} = e.rect;

    const dX = e.deltaRect.left;
    const dY = e.deltaRect.bottom;
    const currentLeft = parseFloat(e.target.style.left);
    const currentBottom = parseFloat(e.target.style.bottom);

    width /= this.xscale;
    height /= this.yscale;

    Object.assign(e.target.style, {
      width: `${width}px`,
      height: `${height}px`,
      left: `${currentLeft + dX}px`,
      bottom: `${currentBottom - dY}px`,
    });
  }

  async handleResizeEnd(e: any) {
    const {sourceid, fieldname} = this;

    const width = Math.round(parseFloat(e.target.style.width));
    let height = Math.round(parseFloat(e.target.style.height));
    if (height < 10) {
      height = 10;
    }
    const multiline = height > 15;

    const newBottom = parseFloat(e.target.style.bottom);
    const originalBottom = parseFloat(e.target.dataset.originalBottom);
    const newLeft = parseFloat(e.target.style.left);
    const originalLeft = parseFloat(e.target.dataset.originalLeft);
    const template = await Store.getTemplate(this.endpoint, this.sourceid);
    const oldField = template.fields.find(f => f.name === fieldname);
    const y = newBottom !== originalBottom ? Math.round(newBottom / this.yscale) : oldField?.y;
    const x = newLeft !== originalLeft ? Math.round(newLeft / this.xscale) : oldField?.x;

    updateField(this.endpoint, sourceid, fieldname, {width, height, x, y, multiline})
      .then(async updatedField => {
        const template = await Store.getTemplate(this.endpoint, this.sourceid);
        const newTemplate = JSON.parse(JSON.stringify(template)) as ITemplate;
        const fieldIndex = newTemplate.fields.findIndex(field => field.name === fieldname);
        if (fieldIndex > -1) {
          newTemplate.fields[fieldIndex] = updatedField;
        }
        Store.updateTemplate(this.sourceid, newTemplate);

        this.settingsChanged?.emit({fieldName: fieldname, field: updatedField});
        Object.assign(e.target.dataset, {x: 0, y: 0, h: 0});
      })
      .catch(e => console.log('Field update failed', e));
  }

  // Signers see a format problem when they leave the field, and it clears as soon as the value is fixed.
  checkFormat(force: boolean) {
    const {field} = Store.getField(this.source, this.sourceid, this.fieldname, this.field);
    if (this.editable || this.source !== 'envelope' || !field || (!force && !this.problem)) {
      return;
    }

    this.problem = getFieldFormatProblem(field as IEnvelopeField, (this.inputEl?.value || '').trim());
  }

  handleInput() {
    const {field} = Store.getField(this.source, this.sourceid, this.fieldname, this.field);
    const input = this.inputEl;
    const textCase = textConfig(field)?.text_case;
    if (textCase && !this.mask && input && !this.editable) {
      const cased = applyCase(input.value, textCase);
      if (cased !== input.value) {
        const caret = input.selectionStart;
        input.value = cased;
        input.setSelectionRange(caret, caret);
      }
    }

    this.checkFormat(false);
  }

  render() {
    const {source, sourceid, fieldname, editable = false, done = false, disabled = false, focused, xscale = 1, yscale = 1} = this;
    const {index, field} = Store.getField(source, sourceid, fieldname, this.field);
    let {required = false, placeholder = '', label = '', width = 150, height = 15, readonly = false, default: value = '', multiline = false} = field || {};
    const signerClass = `signer-${(index % 10) + 1}`;
    const small = height < 15;

    // TODO: Consolidate value/defaultValue handling between template and envelope fields.
    if ((field as any)?.value) {
      value = (field as any)?.value;
    }

    const config = textConfig(field);
    value = applyCase(formatFieldNumber(config?.number, value || ''), config?.text_case);

    // TODO: This is an outdated technique from the old system. We should compute it.
    const maxlength = config?.input_mask || config?.number ? undefined : config?.max_length || width / 5;
    const [min, max] = [config?.number?.min, config?.number?.max].map(limit => (limit == null ? null : formatFieldNumber(config.number, String(limit))));
    const messages: Record<TFieldFormatProblem, string> = {
      format: config?.number ? 'Enter a number.' : FORMAT_MESSAGES[field?.validator || ''],
      range: min && max ? `Enter an amount from ${min} to ${max}.` : min ? `Enter ${min} or more.` : `Enter ${max} or less.`,
      mask: `Enter it like ${config?.input_mask}.`,
      pattern: config?.validation?.message || 'Enter a value in the expected format.',
      length: `Use ${config?.max_length} characters or fewer.`,
    };

    if (done) {
      return (
        <Host class={{'verdocs-field': true, done}} style={{textAlign: config?.align}}>
          {value}
        </Host>
      );
    }

    return (
      <Host class={{'verdocs-field': true, required, disabled, done, focused, small, 'invalid': !!this.problem, [signerClass]: true}}>
        {editable && <div class="edge-top" />}
        {editable && <div class="edge-right" />}
        {editable && <div class="edge-left" />}
        {editable && <div class="edge-bottom" />}

        {label && <label>{label}</label>}

        {multiline ? (
          <textarea
            name={fieldname}
            required={required}
            placeholder={placeholder}
            style={{textAlign: config?.align}}
            disabled={readonly || disabled}
            ref={el => (this.inputEl = el)}
            onFocus={() => (this.focused = true)}
            onInput={() => this.handleInput()}
            onBlur={() => {
              this.focused = false;
              this.checkFormat(true);
            }}
          >
            {value}
          </textarea>
        ) : (
          <input
            type="text"
            value={value}
            name={fieldname}
            required={required}
            maxlength={maxlength}
            style={{textAlign: config?.align}}
            placeholder={placeholder || config?.input_mask || (config?.number ? formatFieldNumber(config.number, '1234.56') : '')}
            disabled={readonly || disabled}
            ref={el => (this.inputEl = el)}
            onFocus={() => (this.focused = true)}
            onInput={() => this.handleInput()}
            onBlur={() => {
              this.focused = false;
              const number = config?.number && !this.editable ? parseFieldNumber(config.number, this.inputEl.value) : null;
              if (number !== null) {
                this.inputEl.value = formatFieldNumber(config.number, String(number));
              }

              this.checkFormat(true);
            }}
          />
        )}

        {this.problem && messages[this.problem] && <div class="format-error">{messages[this.problem]}</div>}

        {editable && (
          <Fragment>
            <div
              id={`verdocs-settings-panel-trigger-${fieldname}`}
              style={{transform: `scale(${Math.floor((1 / xscale) * 1000) / 1000}, ${Math.floor((1 / yscale) * 1000) / 1000})`}}
              class="settings-icon"
              innerHTML={SettingsIcon}
              onClick={(e: any) => {
                e.stopPropagation();
                this.showingProperties = !this.showingProperties;
              }}
            />

            {this.showingProperties && (
              <verdocs-portal anchor={`verdocs-settings-panel-trigger-${fieldname}`} onClickAway={() => (this.showingProperties = false)}>
                <verdocs-template-field-properties
                  templateId={sourceid}
                  fieldName={fieldname}
                  onClose={() => this.hideSettingsPanel()}
                  onDelete={() => {
                    this.deleted?.emit({fieldName: fieldname});
                    return this.hideSettingsPanel();
                  }}
                  onSettingsChanged={e => {
                    this.settingsChanged?.emit(e.detail);
                    return this.hideSettingsPanel();
                  }}
                  helpText={
                    'Text boxes may be used to capture simple text input. Participant-entered values will be stored for later retrieval via the "name" field.<br /><br />If marked required, the participant must complete the field before proceeding.'
                  }
                />
              </verdocs-portal>
            )}
          </Fragment>
        )}
      </Host>
    );
  }
}
