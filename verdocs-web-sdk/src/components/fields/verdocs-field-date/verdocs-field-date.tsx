import {format} from 'date-fns';
import interact from 'interactjs';
import AirDatepicker from 'air-datepicker';
import localeEn from 'air-datepicker/locale/en';
import {ResizeEvent} from '@interactjs/actions/resize/plugin';
import {getDateFieldLimits, type IEnvelopeField, type ITemplate, type ITemplateField, updateField, VerdocsEndpoint} from '@verdocs/js-sdk';
import {Component, Element, Event, EventEmitter, h, Host, Method, Prop, Fragment, State, Listen, Watch} from '@stencil/core';
import {snapToFields} from '../../../utils/SnapToFields';
import {SettingsIcon} from '../../../utils/Icons';
import {FORMAT_DATE} from '../../../utils/Types';
import {Store} from '../../../utils/Datastore';

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

// Signing stores MM/dd/yyyy whatever format the field shows
const STORED_DATE = 'MM/dd/yyyy';

// The earliest and latest dates a field allows, worked out the way js-sdk's isFieldValid checks them
const dateSettings = (field: IEnvelopeField | ITemplateField | null | undefined) => {
  const config = field?.config?.type === 'date' ? field.config : undefined;
  const {min, max} = getDateFieldLimits(config);
  const day = (iso?: string) => (iso ? new Date(`${iso}T00:00:00`) : undefined);
  const [earliest, latest] = [day(min), day(max)];
  const startsToday = !!config?.starts_today && !(earliest && startOfToday() < earliest) && !(latest && startOfToday() > latest);
  return {min: earliest, max: latest, startsToday, pattern: config?.format || FORMAT_DATE};
};

/**
 * Displays a date field. When tapped or clicked, the input element will display a date picker component.
 */
@Component({
  tag: 'verdocs-field-date',
  styleUrl: 'verdocs-field-date.scss',
  shadow: false,
})
export class VerdocsFieldDate {
  @Element() el: HTMLElement;
  private inputEl: HTMLInputElement;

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
   * If set, overrides the field's settings object. Primarily used to support "preview" modes where all fields are disabled.
   */
  @Prop({reflect: true}) disabled?: boolean = false;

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
   * If set, the field will be be scaled vertically by this factor.
   */
  @Prop() field?: ITemplateField;

  /**
   * If set to true, it will force interact to unset the el, resulting in no dragging the field.
   */
  @Prop({reflect: true}) isPreview?: boolean;

  /**
   * Event fired on every character entered into / deleted from the field.
   */
  @Event({composed: true}) settingsPress: EventEmitter;

  /**
   * Event fired when the field's settings are changed.
   */
  @Event({composed: true}) settingsChanged: EventEmitter<{fieldName: string; field: ITemplateField}>;

  /**
   * Event fired when the field is deleted.
   */
  @Event({composed: true}) deleted: EventEmitter<{fieldName: string}>;

  @State() containerId = `verdocs-date-picker-${Math.random().toString(36).substring(2, 11)}`;

  @State() showingProperties?: boolean = false;

  @State() focused = false;

  @Listen('blur', {capture: true})
  handleBlur() {
    this.focused = false;
  }

  @Method()
  async focusField() {
    this.inputEl.focus();
    this.focused = true;
  }

  picker: AirDatepicker<HTMLElement> | null = null;

  componentDidLoad() {
    const {source, sourceid, fieldname} = this;
    const {field} = Store.getField(source, sourceid, fieldname, this.field);
    const {readonly = false} = field || {};
    const {min, max, startsToday, pattern} = dateSettings(field);

    if (!readonly) {
      this.picker = new AirDatepicker<HTMLElement>(`#${this.containerId}`, {
        locale: localeEn,
        isMobile: true,
        autoClose: true,
        minDate: min,
        maxDate: max,
        dateFormat: (date: Date) => format(date, pattern),
        onShow: () => (this.focused = true),
        onHide: () => (this.focused = false),
        onSelect: ({date}) => {
          const picked = Array.isArray(date) ? date[0] : date;
          const event = new CustomEvent('fieldChange', {detail: {date, formattedDate: picked ? format(picked, STORED_DATE) : ''}});
          this.el.dispatchEvent(event);
        },
      });

      // The signer's own empty field fills itself, and signing saves it as if they'd picked it
      if (startsToday && !field?.value && this.source === 'envelope' && !this.disabled && !this.done) {
        this.picker.selectDate(startOfToday());
      }
    }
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
  }

  componentDidRender() {
    interact.dynamicDrop(true);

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
            min: {width: 50, height: 12},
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
    if (height < 12) {
      height = 12;
    }

    const newBottom = parseFloat(e.target.style.bottom);
    const originalBottom = parseFloat(e.target.dataset.originalBottom);
    const newLeft = parseFloat(e.target.style.left);
    const originalLeft = parseFloat(e.target.dataset.originalLeft);
    const template = await Store.getTemplate(this.endpoint, this.sourceid);
    const oldField = template.fields.find(f => f.name === fieldname);
    const y = newBottom !== originalBottom ? Math.round(newBottom / this.yscale) : oldField?.y;
    const x = newLeft !== originalLeft ? Math.round(newLeft / this.xscale) : oldField?.x;

    updateField(this.endpoint, sourceid, fieldname, {width, height, x, y})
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
  }

  // NOTE: We don't use a "date" field here because browsers vary widely in their formatting of it.
  render() {
    const {source, sourceid, fieldname, editable = false, done = false, disabled = false, focused, xscale = 1, yscale = 1} = this;

    const {index, field} = Store.getField(source, sourceid, fieldname, this.field);
    const {required = false, placeholder = 'Date...', value = '', label = '', readonly = false, height = 20, width = 74} = field || {};
    const signerClass = `signer-${(index % 10) + 1}`;
    const small = height < 20 || width < 74;

    const {min, max, startsToday, pattern} = dateSettings(field);

    // Template fields have no value, so the Builder and previews show the default, which can also be an ISO date.
    // The server fills read-only dates that start today when the signer agrees, so we show today until we reload.
    const pending = source === 'envelope' && readonly && startsToday && !done;
    const shown = value || (source === 'template' ? field?.default || '' : pending ? format(startOfToday(), STORED_DATE) : '');
    const [, year, month, date] = shown.match(/^(\d{4})-(\d{2})-(\d{2})/) || [];
    const day = year ? new Date(+year, +month - 1, +date) : /^\d{2}\/\d{2}\/\d{4}$/.test(shown) ? new Date(shown) : null;
    const formattedValue = day && !isNaN(+day) ? format(day, pattern) : shown;

    // Signing stores MM/dd/yyyy, and a prefilled date out of range is the only way to get here
    const chosen = /^\d{2}\/\d{2}\/\d{4}$/.test(value) ? new Date(value) : null;
    const outside = !readonly && !!chosen && ((!!min && chosen < min) || (!!max && chosen > max));
    const describe = (limit: Date) => (+limit === +startOfToday() ? 'today' : format(limit, pattern));
    const rangeMessage =
      min && max ? `Choose a date from ${describe(min)} to ${describe(max)}.` : min ? `Choose ${describe(min)} or later.` : max ? `Choose ${describe(max)} or earlier.` : '';

    if (this.done) {
      return <Host class={{'verdocs-field': true, done}}>{formattedValue}</Host>;
    }

    return (
      <Host class={{'verdocs-field': true, required, disabled, done, focused, small, 'invalid': outside, [signerClass]: true}}>
        {editable && <div class="edge-top" />}
        {editable && <div class="edge-right" />}
        {editable && <div class="edge-left" />}
        {editable && <div class="edge-bottom" />}

        {label && <label>{label}</label>}

        <input
          name={fieldname}
          class="input-el"
          type="text"
          value={formattedValue}
          id={this.containerId}
          placeholder={placeholder}
          disabled={readonly || disabled}
          ref={el => (this.inputEl = el)}
          onFocus={() => (this.focused = true)}
          onBlur={() => (this.focused = false)}
        />

        {outside && <div class="format-error">{rangeMessage}</div>}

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
              <verdocs-portal anchor={`verdocs-settings-panel-trigger-${field.name}`} onClickAway={() => (this.showingProperties = false)}>
                <verdocs-template-field-properties
                  templateId={sourceid}
                  fieldName={fieldname}
                  onClose={() => (this.showingProperties = false)}
                  onDelete={() => {
                    this.deleted?.emit({fieldName: fieldname});
                    return this.hideSettingsPanel();
                  }}
                  onSettingsChanged={e => {
                    this.settingsChanged?.emit(e.detail);
                    return this.hideSettingsPanel();
                  }}
                  helpText={'Date fields allow the user to select a date.'}
                />
              </verdocs-portal>
            )}
          </Fragment>
        )}
      </Host>
    );
  }
}
