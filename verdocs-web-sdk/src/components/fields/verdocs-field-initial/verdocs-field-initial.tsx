import interact from 'interactjs';
import {ResizeEvent} from '@interactjs/actions/resize/plugin';
import {ITemplateField, IEnvelopeField, VerdocsEndpoint, updateField, ITemplate} from '@verdocs/js-sdk';
import {Component, Event, EventEmitter, h, Host, Method, Prop, Fragment, State, Element, Listen, Watch} from '@stencil/core';
import {snapToFields} from '../../../utils/SnapToFields';
import {SettingsIcon} from '../../../utils/Icons';
import {Store} from '../../../utils/Datastore';

/**
 * Displays an initial field. If an initial already exists, it will be displayed and the field
 * will be disabled. Otherwise, a placeholder button will be shown. Clicking the button will
 * show a dialog to adopt an initial.
 *
 * NOTE: When initial fields are completed they will be filled with an initial "stamp".
 * This requires operation against a live, valid envelope. If you are testing this component
 * in Storybook, it will not be visible here.
 */
@Component({
  tag: 'verdocs-field-initial',
  styleUrl: 'verdocs-field-initial.scss',
  shadow: false,
})
export class VerdocsFieldInitial {
  @Element() el: HTMLElement;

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
   * If set, overrides the field's settings object. Primarily used to support "preview" modes where all fields are disabled.
   */
  @Prop({reflect: true}) disabled?: boolean = false;

  /**
   * The document or template field to display.
   */
  @Prop({reflect: true}) initials: string = '';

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
   * If set, provides the ID of already-adopted initials. If present, clicking the field (when empty)
   * will immediately use these initials instead of showing the adoption dialog.
   */
  @Prop({reflect: true}) initialid?: string;

  /**
   * If set to true, it will force interact to unset the el, resulting in no dragging the field.
   */
  @Prop({reflect: true}) isPreview?: boolean;

  /**
   * Event emitted when an initial block is adopted by the user. The event detail will contain the base64 string of the initial image.
   */
  @Event({composed: true}) adopt: EventEmitter<string>;

  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  @Event({composed: true}) exit: EventEmitter;

  /**
   * Event fired when the input field value changes. Note that this will only be fired on blur, tab-out, ENTER key press, etc.
   * It is generally the best event to subscribe to than `input` for most cases EXCEPT autocomplete fields that need to see every
   * keypress.
   */
  @Event({composed: true}) fieldChange: EventEmitter<string>;

  /**
   * Event fired when the field's settings are changed.
   */
  @Event({composed: true}) settingsChanged: EventEmitter<{fieldName: string; field: ITemplateField}>;

  /**
   * Event fired on every character entered into / deleted from the field.
   */
  @Event({composed: true}) settingsPress: EventEmitter;

  /**
   * Event fired when the field is deleted.
   */
  @Event({composed: true}) deleted: EventEmitter<{fieldName: string}>;

  @State() showingProperties?: boolean = false;
  @State() focused?: boolean = false;
  @State() menuOpen = false;

  private closeMenuTimer: any = null;
  private outsideMenuHandler: ((e: Event) => void) | null = null;

  @Method() async focusField() {
    this.el.focus();
    this.focused = true;
  }

  @State()
  tempInitials: string = '';

  componentDidLoad() {
    this.outsideMenuHandler = (e: Event) => {
      if (this.menuOpen && !this.el.contains(e.target as Node)) {
        this.closeMenu();
      }
    };
    document.addEventListener('pointerdown', this.outsideMenuHandler);
  }

  disconnectedCallback() {
    if (this.closeMenuTimer) {
      clearTimeout(this.closeMenuTimer);
      this.closeMenuTimer = null;
    }
    if (this.outsideMenuHandler) {
      document.removeEventListener('pointerdown', this.outsideMenuHandler);
      this.outsideMenuHandler = null;
    }
    // Clear any interact.js drag/resize bindings so they don't leak if the DOM element is reused elsewhere
    interact(this.el).unset();
  }

  private openMenu = () => {
    if (this.closeMenuTimer) {
      clearTimeout(this.closeMenuTimer);
      this.closeMenuTimer = null;
    }
    this.menuOpen = true;
  };

  private scheduleCloseMenu = () => {
    if (this.closeMenuTimer) {
      clearTimeout(this.closeMenuTimer);
    }
    this.closeMenuTimer = setTimeout(() => {
      this.menuOpen = false;
      this.closeMenuTimer = null;
    }, 150);
  };

  private closeMenu = () => {
    if (this.closeMenuTimer) {
      clearTimeout(this.closeMenuTimer);
      this.closeMenuTimer = null;
    }
    this.menuOpen = false;
  };

  @Watch('editable')
  onEditableChanged(newVal: boolean, oldVal: boolean) {
    // When transitioning out of editable mode (e.g., builder -> preview tab), clear interact bindings
    if (oldVal && !newVal) {
      interact(this.el).unset();
    }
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
            min: {width: 71, height: 36},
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

  @Listen('blur')
  handleBlur() {
    this.focused = false;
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
    if (height < 20) {
      height = 15;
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

  render() {
    const {source, sourceid, fieldname, editable = false, done = false, disabled = false, focused, xscale = 1, yscale = 1} = this;

    const {index, field} = Store.getField(source, sourceid, fieldname, this.field);
    const {required = false, value = '', label = '', settings = {}} = field || {};
    const signerClass = `signer-${(index % 10) + 1}`;
    const {base64} = settings;

    if (done) {
      return <Host class={{'verdocs-field': true,done}}>{value && <img src={value} alt="Initial" />}</Host>;
    }

    return (
      <Host class={{'verdocs-field': true,required, disabled, done, focused, filled: !!base64, 'menu-open': this.menuOpen, [signerClass]: true}}>
        {editable && <div class="edge-right" />}
        {editable && <div class="edge-left" />}
        {editable && <div class="edge-top" />}
        {editable && <div class="edge-bottom" />}

        {label && <label>{label}</label>}

        {base64 ? (
          <div
            class={{'initial-container': true, 'menu-open': this.menuOpen}}
            onMouseEnter={() => !disabled && this.openMenu()}
            onMouseLeave={() => this.scheduleCloseMenu()}
            onClick={e => {
              e.stopPropagation();
              if (disabled) return;
              this.menuOpen ? this.closeMenu() : this.openMenu();
            }}
          >
            <img src={base64} alt="Initial" />
            {this.menuOpen && (
              <div class="action-menu" onMouseEnter={() => this.openMenu()} onMouseLeave={() => this.scheduleCloseMenu()}>
                <button
                  type="button"
                  class="menu-item"
                  onClick={e => {
                    e.stopPropagation();
                    if (disabled) return;
                    console.log('[INITIAL] Editing initials');
                    this.closeMenu();
                    this.adopt.emit();
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  class="menu-item"
                  onClick={e => {
                    e.stopPropagation();
                    if (disabled) return;
                    console.log('[INITIAL] Clearing initials');
                    this.closeMenu();
                    this.fieldChange?.emit(null);
                  }}
                >
                  Clear
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => {
              if (disabled) return;
              // If we already have an initial ID, use it immediately
              if (this.initialid) {
                console.log('[INITIAL] Reusing existing initials', this.initialid);
                this.fieldChange?.emit(this.initialid);
              } else {
                this.adopt.emit();
              }
            }}
          >
            Initial
          </button>
        )}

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
                  onClose={() => (this.showingProperties = false)}
                  onDelete={() => {
                    this.deleted?.emit({fieldName: field.name});
                    return this.hideSettingsPanel();
                  }}
                  onSettingsChanged={e => {
                    this.settingsChanged?.emit(e.detail);
                    return this.hideSettingsPanel();
                  }}
                  helpText={"initial fields capture the recipient's initials on a clause or page."}
                />
              </verdocs-portal>
            )}
          </Fragment>
        )}
      </Host>
    );
  }
}
