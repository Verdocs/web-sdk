/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import type { Components } from '@verdocs/web-sdk/components';

import { defineCustomElement as defineVerdocsAdoptSignatureDialog } from '@verdocs/web-sdk/components/verdocs-adopt-signature-dialog.js';
import { defineCustomElement as defineVerdocsAuth } from '@verdocs/web-sdk/components/verdocs-auth.js';
import { defineCustomElement as defineVerdocsBuild } from '@verdocs/web-sdk/components/verdocs-build.js';
import { defineCustomElement as defineVerdocsBuilder } from '@verdocs/web-sdk/components/verdocs-builder.js';
import { defineCustomElement as defineVerdocsBuilderFields } from '@verdocs/web-sdk/components/verdocs-builder-fields.js';
import { defineCustomElement as defineVerdocsButton } from '@verdocs/web-sdk/components/verdocs-button.js';
import { defineCustomElement as defineVerdocsButtonPanel } from '@verdocs/web-sdk/components/verdocs-button-panel.js';
import { defineCustomElement as defineVerdocsCheckbox } from '@verdocs/web-sdk/components/verdocs-checkbox.js';
import { defineCustomElement as defineVerdocsClickwrap } from '@verdocs/web-sdk/components/verdocs-clickwrap.js';
import { defineCustomElement as defineVerdocsComponentError } from '@verdocs/web-sdk/components/verdocs-component-error.js';
import { defineCustomElement as defineVerdocsContactPicker } from '@verdocs/web-sdk/components/verdocs-contact-picker.js';
import { defineCustomElement as defineVerdocsDateInput } from '@verdocs/web-sdk/components/verdocs-date-input.js';
import { defineCustomElement as defineVerdocsDelegateDialog } from '@verdocs/web-sdk/components/verdocs-delegate-dialog.js';
import { defineCustomElement as defineVerdocsDialog } from '@verdocs/web-sdk/components/verdocs-dialog.js';
import { defineCustomElement as defineVerdocsDisclosureDialog } from '@verdocs/web-sdk/components/verdocs-disclosure-dialog.js';
import { defineCustomElement as defineVerdocsDownloadDialog } from '@verdocs/web-sdk/components/verdocs-download-dialog.js';
import { defineCustomElement as defineVerdocsDropdown } from '@verdocs/web-sdk/components/verdocs-dropdown.js';
import { defineCustomElement as defineVerdocsEnvelopeDocumentPage } from '@verdocs/web-sdk/components/verdocs-envelope-document-page.js';
import { defineCustomElement as defineVerdocsEnvelopeRecipientLink } from '@verdocs/web-sdk/components/verdocs-envelope-recipient-link.js';
import { defineCustomElement as defineVerdocsEnvelopeRecipientSummary } from '@verdocs/web-sdk/components/verdocs-envelope-recipient-summary.js';
import { defineCustomElement as defineVerdocsEnvelopeSidebar } from '@verdocs/web-sdk/components/verdocs-envelope-sidebar.js';
import { defineCustomElement as defineVerdocsEnvelopeUpdateRecipient } from '@verdocs/web-sdk/components/verdocs-envelope-update-recipient.js';
import { defineCustomElement as defineVerdocsEnvelopesList } from '@verdocs/web-sdk/components/verdocs-envelopes-list.js';
import { defineCustomElement as defineVerdocsFieldAttachment } from '@verdocs/web-sdk/components/verdocs-field-attachment.js';
import { defineCustomElement as defineVerdocsFieldCheckbox } from '@verdocs/web-sdk/components/verdocs-field-checkbox.js';
import { defineCustomElement as defineVerdocsFieldDate } from '@verdocs/web-sdk/components/verdocs-field-date.js';
import { defineCustomElement as defineVerdocsFieldDropdown } from '@verdocs/web-sdk/components/verdocs-field-dropdown.js';
import { defineCustomElement as defineVerdocsFieldInitial } from '@verdocs/web-sdk/components/verdocs-field-initial.js';
import { defineCustomElement as defineVerdocsFieldPayment } from '@verdocs/web-sdk/components/verdocs-field-payment.js';
import { defineCustomElement as defineVerdocsFieldRadio } from '@verdocs/web-sdk/components/verdocs-field-radio.js';
import { defineCustomElement as defineVerdocsFieldSignature } from '@verdocs/web-sdk/components/verdocs-field-signature.js';
import { defineCustomElement as defineVerdocsFieldTextarea } from '@verdocs/web-sdk/components/verdocs-field-textarea.js';
import { defineCustomElement as defineVerdocsFieldTextbox } from '@verdocs/web-sdk/components/verdocs-field-textbox.js';
import { defineCustomElement as defineVerdocsFieldTimestamp } from '@verdocs/web-sdk/components/verdocs-field-timestamp.js';
import { defineCustomElement as defineVerdocsFileChooser } from '@verdocs/web-sdk/components/verdocs-file-chooser.js';
import { defineCustomElement as defineVerdocsFlag } from '@verdocs/web-sdk/components/verdocs-flag.js';
import { defineCustomElement as defineVerdocsHelpIcon } from '@verdocs/web-sdk/components/verdocs-help-icon.js';
import { defineCustomElement as defineVerdocsIdScanDialog } from '@verdocs/web-sdk/components/verdocs-id-scan-dialog.js';
import { defineCustomElement as defineVerdocsInitialDialog } from '@verdocs/web-sdk/components/verdocs-initial-dialog.js';
import { defineCustomElement as defineVerdocsKbaDialog } from '@verdocs/web-sdk/components/verdocs-kba-dialog.js';
import { defineCustomElement as defineVerdocsLoader } from '@verdocs/web-sdk/components/verdocs-loader.js';
import { defineCustomElement as defineVerdocsMenuPanel } from '@verdocs/web-sdk/components/verdocs-menu-panel.js';
import { defineCustomElement as defineVerdocsMultiselect } from '@verdocs/web-sdk/components/verdocs-multiselect.js';
import { defineCustomElement as defineVerdocsOkDialog } from '@verdocs/web-sdk/components/verdocs-ok-dialog.js';
import { defineCustomElement as defineVerdocsOrganizationCard } from '@verdocs/web-sdk/components/verdocs-organization-card.js';
import { defineCustomElement as defineVerdocsOtpDialog } from '@verdocs/web-sdk/components/verdocs-otp-dialog.js';
import { defineCustomElement as defineVerdocsPagination } from '@verdocs/web-sdk/components/verdocs-pagination.js';
import { defineCustomElement as defineVerdocsPasscodeDialog } from '@verdocs/web-sdk/components/verdocs-passcode-dialog.js';
import { defineCustomElement as defineVerdocsPortal } from '@verdocs/web-sdk/components/verdocs-portal.js';
import { defineCustomElement as defineVerdocsPreview } from '@verdocs/web-sdk/components/verdocs-preview.js';
import { defineCustomElement as defineVerdocsProgressBar } from '@verdocs/web-sdk/components/verdocs-progress-bar.js';
import { defineCustomElement as defineVerdocsQuestionDialog } from '@verdocs/web-sdk/components/verdocs-question-dialog.js';
import { defineCustomElement as defineVerdocsQuickFilter } from '@verdocs/web-sdk/components/verdocs-quick-filter.js';
import { defineCustomElement as defineVerdocsQuickFunctions } from '@verdocs/web-sdk/components/verdocs-quick-functions.js';
import { defineCustomElement as defineVerdocsRadioButton } from '@verdocs/web-sdk/components/verdocs-radio-button.js';
import { defineCustomElement as defineVerdocsSearchBox } from '@verdocs/web-sdk/components/verdocs-search-box.js';
import { defineCustomElement as defineVerdocsSearchTabs } from '@verdocs/web-sdk/components/verdocs-search-tabs.js';
import { defineCustomElement as defineVerdocsSelectInput } from '@verdocs/web-sdk/components/verdocs-select-input.js';
import { defineCustomElement as defineVerdocsSend } from '@verdocs/web-sdk/components/verdocs-send.js';
import { defineCustomElement as defineVerdocsSign } from '@verdocs/web-sdk/components/verdocs-sign.js';
import { defineCustomElement as defineVerdocsSignFooter } from '@verdocs/web-sdk/components/verdocs-sign-footer.js';
import { defineCustomElement as defineVerdocsSignatureDialog } from '@verdocs/web-sdk/components/verdocs-signature-dialog.js';
import { defineCustomElement as defineVerdocsSigningProgress } from '@verdocs/web-sdk/components/verdocs-signing-progress.js';
import { defineCustomElement as defineVerdocsSpinner } from '@verdocs/web-sdk/components/verdocs-spinner.js';
import { defineCustomElement as defineVerdocsStatusIndicator } from '@verdocs/web-sdk/components/verdocs-status-indicator.js';
import { defineCustomElement as defineVerdocsSwitch } from '@verdocs/web-sdk/components/verdocs-switch.js';
import { defineCustomElement as defineVerdocsTable } from '@verdocs/web-sdk/components/verdocs-table.js';
import { defineCustomElement as defineVerdocsTabs } from '@verdocs/web-sdk/components/verdocs-tabs.js';
import { defineCustomElement as defineVerdocsTemplateAttachments } from '@verdocs/web-sdk/components/verdocs-template-attachments.js';
import { defineCustomElement as defineVerdocsTemplateBuildTabs } from '@verdocs/web-sdk/components/verdocs-template-build-tabs.js';
import { defineCustomElement as defineVerdocsTemplateCard } from '@verdocs/web-sdk/components/verdocs-template-card.js';
import { defineCustomElement as defineVerdocsTemplateCreate } from '@verdocs/web-sdk/components/verdocs-template-create.js';
import { defineCustomElement as defineVerdocsTemplateDocumentPage } from '@verdocs/web-sdk/components/verdocs-template-document-page.js';
import { defineCustomElement as defineVerdocsTemplateFieldProperties } from '@verdocs/web-sdk/components/verdocs-template-field-properties.js';
import { defineCustomElement as defineVerdocsTemplateFields } from '@verdocs/web-sdk/components/verdocs-template-fields.js';
import { defineCustomElement as defineVerdocsTemplateRoleProperties } from '@verdocs/web-sdk/components/verdocs-template-role-properties.js';
import { defineCustomElement as defineVerdocsTemplateRoles } from '@verdocs/web-sdk/components/verdocs-template-roles.js';
import { defineCustomElement as defineVerdocsTemplateSettings } from '@verdocs/web-sdk/components/verdocs-template-settings.js';
import { defineCustomElement as defineVerdocsTemplateStar } from '@verdocs/web-sdk/components/verdocs-template-star.js';
import { defineCustomElement as defineVerdocsTemplateTags } from '@verdocs/web-sdk/components/verdocs-template-tags.js';
import { defineCustomElement as defineVerdocsTemplatesList } from '@verdocs/web-sdk/components/verdocs-templates-list.js';
import { defineCustomElement as defineVerdocsTextInput } from '@verdocs/web-sdk/components/verdocs-text-input.js';
import { defineCustomElement as defineVerdocsToggle } from '@verdocs/web-sdk/components/verdocs-toggle.js';
import { defineCustomElement as defineVerdocsToggleButton } from '@verdocs/web-sdk/components/verdocs-toggle-button.js';
import { defineCustomElement as defineVerdocsToolbarIcon } from '@verdocs/web-sdk/components/verdocs-toolbar-icon.js';
import { defineCustomElement as defineVerdocsUploadDialog } from '@verdocs/web-sdk/components/verdocs-upload-dialog.js';
import { defineCustomElement as defineVerdocsView } from '@verdocs/web-sdk/components/verdocs-view.js';
@ProxyCmp({
  defineCustomElementFn: defineVerdocsAdoptSignatureDialog,
  inputs: ['name', 'nameLocked']
})
@Component({
  selector: 'verdocs-adopt-signature-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['name', 'nameLocked'],
  outputs: ['next', 'exit'],
})
export class VerdocsAdoptSignatureDialog {
  protected el: HTMLVerdocsAdoptSignatureDialogElement;
  @Output() next = new EventEmitter<VerdocsAdoptSignatureDialogCustomEvent<{signature: string; initials: string}>>();
  @Output() exit = new EventEmitter<VerdocsAdoptSignatureDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsAdoptSignatureDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsAdoptSignatureDialog extends Components.VerdocsAdoptSignatureDialog {
  /**
   * Fired when the user completes the dialog and clicks Adopt. The event detail will contain a base64-encoded string
representation of the signature adopted.
   */
  next: EventEmitter<VerdocsAdoptSignatureDialogCustomEvent<{signature: string; initials: string}>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsAdoptSignatureDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsAuth,
  inputs: ['displayMode', 'endpoint', 'logo', 'showSocialLogins', 'visible']
})
@Component({
  selector: 'verdocs-auth',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['displayMode', 'endpoint', 'logo', 'showSocialLogins', 'visible'],
  outputs: ['authenticated', 'sdkError'],
})
export class VerdocsAuth {
  protected el: HTMLVerdocsAuthElement;
  @Output() authenticated = new EventEmitter<VerdocsAuthCustomEvent<IVerdocsAuthIAuthStatus>>();
  @Output() sdkError = new EventEmitter<VerdocsAuthCustomEvent<IVerdocsAuthSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsAuthCustomEvent } from '@verdocs/web-sdk/components';
import type { IAuthStatus as IVerdocsAuthIAuthStatus } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsAuthSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsAuth extends Components.VerdocsAuth {
  /**
   * Event fired when session authentication process has completed. Check the event
contents for completion status. This event will always be called at least once,
when the component is first rendered.
   */
  authenticated: EventEmitter<VerdocsAuthCustomEvent<IVerdocsAuthIAuthStatus>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsAuthCustomEvent<IVerdocsAuthSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsBuild,
  inputs: ['endpoint', 'step', 'templateId']
})
@Component({
  selector: 'verdocs-build',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'step', 'templateId'],
  outputs: ['cancel', 'sdkError', 'stepChanged', 'send', 'templateUpdated', 'templateCreated', 'rolesUpdated'],
})
export class VerdocsBuild {
  protected el: HTMLVerdocsBuildElement;
  @Output() cancel = new EventEmitter<VerdocsBuildCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsBuildCustomEvent<IVerdocsBuildSDKError>>();
  @Output() stepChanged = new EventEmitter<VerdocsBuildCustomEvent<IVerdocsBuildTVerdocsBuildStep>>();
  @Output() send = new EventEmitter<VerdocsBuildCustomEvent<{recipients: IVerdocsBuildICreateEnvelopeRecipientFromTemplate[]; name: string; template_id: string}>>();
  @Output() templateUpdated = new EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; template: IVerdocsBuildITemplate; event: string}>>();
  @Output() templateCreated = new EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; template: IVerdocsBuildITemplate; event: string}>>();
  @Output() rolesUpdated = new EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsBuildIRole[]}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsBuildCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsBuildSDKError } from '@verdocs/web-sdk/components';
import type { TVerdocsBuildStep as IVerdocsBuildTVerdocsBuildStep } from '@verdocs/web-sdk/components';
import type { ICreateEnvelopeRecipientFromTemplate as IVerdocsBuildICreateEnvelopeRecipientFromTemplate } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsBuildVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsBuildITemplate } from '@verdocs/web-sdk/components';
import type { IRole as IVerdocsBuildIRole } from '@verdocs/web-sdk/components';

export declare interface VerdocsBuild extends Components.VerdocsBuild {
  /**
   * Event fired if the user clicks Cancel.
   */
  cancel: EventEmitter<VerdocsBuildCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsBuildCustomEvent<IVerdocsBuildSDKError>>;
  /**
   * Event fired when the user selects a different step.
   */
  stepChanged: EventEmitter<VerdocsBuildCustomEvent<IVerdocsBuildTVerdocsBuildStep>>;
  /**
   * The user completed the Send form and clicked send.
   */
  send: EventEmitter<VerdocsBuildCustomEvent<{recipients: IVerdocsBuildICreateEnvelopeRecipientFromTemplate[]; name: string; template_id: string}>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  templateUpdated: EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; template: IVerdocsBuildITemplate; event: string}>>;
  /**
   * Event fired when the template is created by the upload step.
   */
  templateCreated: EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; template: IVerdocsBuildITemplate; event: string}>>;
  /**
   * Event fired when roles are updated in the roles step.
   */
  rolesUpdated: EventEmitter<VerdocsBuildCustomEvent<{endpoint: IVerdocsBuildVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsBuildIRole[]}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsBuilder,
  inputs: ['contrast', 'endpoint', 'step', 'templateId']
})
@Component({
  selector: 'verdocs-builder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['contrast', 'endpoint', 'step', 'templateId'],
  outputs: ['cancel', 'sdkError', 'stepChanged', 'send', 'templateUpdated', 'templateCreated', 'rolesUpdated'],
})
export class VerdocsBuilder {
  protected el: HTMLVerdocsBuilderElement;
  @Output() cancel = new EventEmitter<VerdocsBuilderCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsBuilderCustomEvent<IVerdocsBuilderSDKError>>();
  @Output() stepChanged = new EventEmitter<VerdocsBuilderCustomEvent<IVerdocsBuilderTVerdocsBuildStep>>();
  @Output() send = new EventEmitter<VerdocsBuilderCustomEvent<{recipients: IVerdocsBuilderICreateEnvelopeRecipientFromTemplate[]; name: string; template_id: string}>>();
  @Output() templateUpdated = new EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; template: IVerdocsBuilderITemplate; event: string}>>();
  @Output() templateCreated = new EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; template: IVerdocsBuilderITemplate; event: string}>>();
  @Output() rolesUpdated = new EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsBuilderIRole[]}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsBuilderCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsBuilderSDKError } from '@verdocs/web-sdk/components';
import type { TVerdocsBuildStep as IVerdocsBuilderTVerdocsBuildStep } from '@verdocs/web-sdk/components';
import type { ICreateEnvelopeRecipientFromTemplate as IVerdocsBuilderICreateEnvelopeRecipientFromTemplate } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsBuilderVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsBuilderITemplate } from '@verdocs/web-sdk/components';
import type { IRole as IVerdocsBuilderIRole } from '@verdocs/web-sdk/components';

export declare interface VerdocsBuilder extends Components.VerdocsBuilder {
  /**
   * Event fired if the user clicks Cancel.
   */
  cancel: EventEmitter<VerdocsBuilderCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsBuilderCustomEvent<IVerdocsBuilderSDKError>>;
  /**
   * Event fired when the user selects a different step.
   */
  stepChanged: EventEmitter<VerdocsBuilderCustomEvent<IVerdocsBuilderTVerdocsBuildStep>>;
  /**
   * The user completed the Send form and clicked send.
   */
  send: EventEmitter<VerdocsBuilderCustomEvent<{recipients: IVerdocsBuilderICreateEnvelopeRecipientFromTemplate[]; name: string; template_id: string}>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  templateUpdated: EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; template: IVerdocsBuilderITemplate; event: string}>>;
  /**
   * Event fired when the template is created by the upload step.
   */
  templateCreated: EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; template: IVerdocsBuilderITemplate; event: string}>>;
  /**
   * Event fired when roles are updated in the roles step.
   */
  rolesUpdated: EventEmitter<VerdocsBuilderCustomEvent<{endpoint: IVerdocsBuilderVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsBuilderIRole[]}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsBuilderFields,
  inputs: ['contrast', 'endpoint', 'showTour', 'templateId']
})
@Component({
  selector: 'verdocs-builder-fields',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['contrast', 'endpoint', 'showTour', 'templateId'],
  outputs: ['sdkError', 'templateUpdated'],
})
export class VerdocsBuilderFields {
  protected el: HTMLVerdocsBuilderFieldsElement;
  @Output() sdkError = new EventEmitter<VerdocsBuilderFieldsCustomEvent<IVerdocsBuilderFieldsSDKError>>();
  @Output() templateUpdated = new EventEmitter<VerdocsBuilderFieldsCustomEvent<{endpoint: IVerdocsBuilderFieldsVerdocsEndpoint; template: IVerdocsBuilderFieldsITemplate; event: 'added-field' | 'updated-field' | 'deleted-field'}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsBuilderFieldsCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsBuilderFieldsSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsBuilderFieldsVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsBuilderFieldsITemplate } from '@verdocs/web-sdk/components';

export declare interface VerdocsBuilderFields extends Components.VerdocsBuilderFields {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsBuilderFieldsCustomEvent<IVerdocsBuilderFieldsSDKError>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  templateUpdated: EventEmitter<VerdocsBuilderFieldsCustomEvent<{endpoint: IVerdocsBuilderFieldsVerdocsEndpoint; template: IVerdocsBuilderFieldsITemplate; event: 'added-field' | 'updated-field' | 'deleted-field'}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsButton,
  inputs: ['disabled', 'endIcon', 'label', 'size', 'startIcon', 'type', 'variant']
})
@Component({
  selector: 'verdocs-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'endIcon', { name: 'label', required: true }, 'size', 'startIcon', 'type', 'variant'],
})
export class VerdocsButton {
  protected el: HTMLVerdocsButtonElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsButton extends Components.VerdocsButton {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsButtonPanel,
  inputs: ['icon'],
  methods: ['showPanel', 'hidePanel', 'toggle']
})
@Component({
  selector: 'verdocs-button-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['icon'],
})
export class VerdocsButtonPanel {
  protected el: HTMLVerdocsButtonPanelElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsButtonPanel extends Components.VerdocsButtonPanel {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsCheckbox,
  inputs: ['checked', 'disabled', 'label', 'name', 'size', 'theme', 'value']
})
@Component({
  selector: 'verdocs-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'label', 'name', 'size', 'theme', 'value'],
})
export class VerdocsCheckbox {
  protected el: HTMLVerdocsCheckboxElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsCheckbox extends Components.VerdocsCheckbox {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsClickwrap,
  inputs: ['acceptLabel', 'checkboxLabel', 'declineLabel', 'endpoint', 'heading', 'surface', 'token']
})
@Component({
  selector: 'verdocs-clickwrap',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['acceptLabel', 'checkboxLabel', 'declineLabel', 'endpoint', 'heading', 'surface', 'token'],
  outputs: ['current', 'shown', 'accepted', 'declined', 'sdkError'],
})
export class VerdocsClickwrap {
  protected el: HTMLVerdocsClickwrapElement;
  @Output() current = new EventEmitter<VerdocsClickwrapCustomEvent<void>>();
  @Output() shown = new EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapPublicSession>>();
  @Output() accepted = new EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapOutcomeResult>>();
  @Output() declined = new EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapOutcomeResult>>();
  @Output() sdkError = new EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsClickwrapCustomEvent } from '@verdocs/web-sdk/components';
import type { IClickwrapPublicSession as IVerdocsClickwrapIClickwrapPublicSession } from '@verdocs/web-sdk/components';
import type { IClickwrapOutcomeResult as IVerdocsClickwrapIClickwrapOutcomeResult } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsClickwrapSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsClickwrap extends Components.VerdocsClickwrap {
  /**
   * Event fired when there's nothing to accept (the token is empty). Nothing is rendered.
   */
  current: EventEmitter<VerdocsClickwrapCustomEvent<void>>;
  /**
   * Event fired once the terms are on screen.
   */
  shown: EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapPublicSession>>;
  /**
   * Event fired when the person accepts and the record is saved.
   */
  accepted: EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapOutcomeResult>>;
  /**
   * Event fired when the person declines and the record is saved.
   */
  declined: EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapIClickwrapOutcomeResult>>;
  /**
   * Event fired if an error occurs, such as an expired token or a failed save. The component stays usable after a
failed save, so the person can try again.
   */
  sdkError: EventEmitter<VerdocsClickwrapCustomEvent<IVerdocsClickwrapSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsComponentError,
  inputs: ['message']
})
@Component({
  selector: 'verdocs-component-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['message'],
})
export class VerdocsComponentError {
  protected el: HTMLVerdocsComponentErrorElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsComponentError extends Components.VerdocsComponentError {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsContactPicker,
  inputs: ['contactSuggestions', 'endpoint', 'requireMatch', 'showCancel', 'templateRole']
})
@Component({
  selector: 'verdocs-contact-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['contactSuggestions', 'endpoint', 'requireMatch', 'showCancel', 'templateRole'],
  outputs: ['searchContacts', 'exit', 'next'],
})
export class VerdocsContactPicker {
  protected el: HTMLVerdocsContactPickerElement;
  @Output() searchContacts = new EventEmitter<VerdocsContactPickerCustomEvent<IVerdocsContactPickerIContactSearchEvent>>();
  @Output() exit = new EventEmitter<VerdocsContactPickerCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsContactPickerCustomEvent<IVerdocsContactPickerIContactSelectEvent>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsContactPickerCustomEvent } from '@verdocs/web-sdk/components';
import type { IContactSearchEvent as IVerdocsContactPickerIContactSearchEvent } from '@verdocs/web-sdk/components';
import type { IContactSelectEvent as IVerdocsContactPickerIContactSelectEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsContactPicker extends Components.VerdocsContactPicker {
  /**
   * Event fired when the user enters text in the search field. The calling application may use this to update
the `contactSuggestions` property.
   */
  searchContacts: EventEmitter<VerdocsContactPickerCustomEvent<IVerdocsContactPickerIContactSearchEvent>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsContactPickerCustomEvent<any>>;
  /**
   * Event fired when the user changes the type.
   */
  next: EventEmitter<VerdocsContactPickerCustomEvent<IVerdocsContactPickerIContactSelectEvent>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDateInput,
  inputs: ['disabled', 'helpText', 'label', 'placeholder', 'required', 'value'],
  methods: ['focusField']
})
@Component({
  selector: 'verdocs-date-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'helpText', 'label', 'placeholder', 'required', 'value'],
})
export class VerdocsDateInput {
  protected el: HTMLVerdocsDateInputElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsDateInput extends Components.VerdocsDateInput {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDelegateDialog,
  inputs: ['endpoint', 'envelope']
})
@Component({
  selector: 'verdocs-delegate-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'envelope'],
  outputs: ['exit', 'next'],
})
export class VerdocsDelegateDialog {
  protected el: HTMLVerdocsDelegateDialogElement;
  @Output() exit = new EventEmitter<VerdocsDelegateDialogCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsDelegateDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsDelegateDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsDelegateDialog extends Components.VerdocsDelegateDialog {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsDelegateDialogCustomEvent<any>>;
  /**
   * Event fired when the process has completed successfully.
   */
  next: EventEmitter<VerdocsDelegateDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDialog,
  inputs: ['persistent']
})
@Component({
  selector: 'verdocs-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['persistent'],
  outputs: ['exit'],
})
export class VerdocsDialog {
  protected el: HTMLVerdocsDialogElement;
  @Output() exit = new EventEmitter<VerdocsDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsDialog extends Components.VerdocsDialog {
  /**
   * Event fired when the dialog is dismissed by clicking the background overlay.
   */
  exit: EventEmitter<VerdocsDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDisclosureDialog,
  inputs: ['delegator', 'disclosures']
})
@Component({
  selector: 'verdocs-disclosure-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['delegator', 'disclosures'],
  outputs: ['decline', 'delegate', 'accept'],
})
export class VerdocsDisclosureDialog {
  protected el: HTMLVerdocsDisclosureDialogElement;
  @Output() decline = new EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>();
  @Output() delegate = new EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>();
  @Output() accept = new EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsDisclosureDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsDisclosureDialog extends Components.VerdocsDisclosureDialog {
  /**
   * Event fired when the user chooses to decline.
   */
  decline: EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>;
  /**
   * Event fired when the user chooses to delegate signing.
   */
  delegate: EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>;
  /**
   * Event fired when the user chooses to proceed.
   */
  accept: EventEmitter<VerdocsDisclosureDialogCustomEvent<{first_name: string; last_name: string; email: string; phone: string; message: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDownloadDialog,
  inputs: ['documents', 'hasCertificate', 'polling', 'signed']
})
@Component({
  selector: 'verdocs-download-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['documents', 'hasCertificate', 'polling', 'signed'],
  outputs: ['download', 'exit'],
})
export class VerdocsDownloadDialog {
  protected el: HTMLVerdocsDownloadDialogElement;
  @Output() download = new EventEmitter<VerdocsDownloadDialogCustomEvent<{action: IVerdocsDownloadDialogDownloadAction; documentId?: string}>>();
  @Output() exit = new EventEmitter<VerdocsDownloadDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsDownloadDialogCustomEvent } from '@verdocs/web-sdk/components';
import type { DownloadAction as IVerdocsDownloadDialogDownloadAction } from '@verdocs/web-sdk/components';

export declare interface VerdocsDownloadDialog extends Components.VerdocsDownloadDialog {
  /**
   * Event fired when an option is selected.
   */
  download: EventEmitter<VerdocsDownloadDialogCustomEvent<{action: IVerdocsDownloadDialogDownloadAction; documentId?: string}>>;
  /**
   * Event fired when Cancel is pressed or background is clicked.
   */
  exit: EventEmitter<VerdocsDownloadDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsDropdown,
  inputs: ['options']
})
@Component({
  selector: 'verdocs-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['options'],
  outputs: ['optionSelected'],
})
export class VerdocsDropdown {
  protected el: HTMLVerdocsDropdownElement;
  @Output() optionSelected = new EventEmitter<VerdocsDropdownCustomEvent<IVerdocsDropdownIMenuOption>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsDropdownCustomEvent } from '@verdocs/web-sdk/components';
import type { IMenuOption as IVerdocsDropdownIMenuOption } from '@verdocs/web-sdk/components';

export declare interface VerdocsDropdown extends Components.VerdocsDropdown {
  /**
   * Event fired when a menu option is clicked.
Web Component events need to be "composed" to cross the Shadow DOM and be received by parent frameworks.
   */
  optionSelected: EventEmitter<VerdocsDropdownCustomEvent<IVerdocsDropdownIMenuOption>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopeDocumentPage,
  inputs: ['documentId', 'endpoint', 'envelopeId', 'layers', 'pageNumber', 'type', 'virtualHeight', 'virtualWidth']
})
@Component({
  selector: 'verdocs-envelope-document-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['documentId', 'endpoint', 'envelopeId', 'layers', 'pageNumber', 'type', 'virtualHeight', 'virtualWidth'],
  outputs: ['pageRendered'],
})
export class VerdocsEnvelopeDocumentPage {
  protected el: HTMLVerdocsEnvelopeDocumentPageElement;
  @Output() pageRendered = new EventEmitter<VerdocsEnvelopeDocumentPageCustomEvent<IVerdocsEnvelopeDocumentPageIDocumentPageInfo>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopeDocumentPageCustomEvent } from '@verdocs/web-sdk/components';
import type { IDocumentPageInfo as IVerdocsEnvelopeDocumentPageIDocumentPageInfo } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopeDocumentPage extends Components.VerdocsEnvelopeDocumentPage {
  /**
   * Fired when a page has been rendered. This is also fired when the page is resized.
   */
  pageRendered: EventEmitter<VerdocsEnvelopeDocumentPageCustomEvent<IVerdocsEnvelopeDocumentPageIDocumentPageInfo>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopeRecipientLink,
  inputs: ['endpoint', 'envelopeId', 'roleName']
})
@Component({
  selector: 'verdocs-envelope-recipient-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'envelopeId', 'roleName'],
  outputs: ['next', 'sdkError'],
})
export class VerdocsEnvelopeRecipientLink {
  protected el: HTMLVerdocsEnvelopeRecipientLinkElement;
  @Output() next = new EventEmitter<VerdocsEnvelopeRecipientLinkCustomEvent<{envelope: IVerdocsEnvelopeRecipientLinkIEnvelope}>>();
  @Output() sdkError = new EventEmitter<VerdocsEnvelopeRecipientLinkCustomEvent<IVerdocsEnvelopeRecipientLinkSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopeRecipientLinkCustomEvent } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsEnvelopeRecipientLinkIEnvelope } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsEnvelopeRecipientLinkSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopeRecipientLink extends Components.VerdocsEnvelopeRecipientLink {
  /**
   * Event fired when the user clicks Done to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  next: EventEmitter<VerdocsEnvelopeRecipientLinkCustomEvent<{envelope: IVerdocsEnvelopeRecipientLinkIEnvelope}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsEnvelopeRecipientLinkCustomEvent<IVerdocsEnvelopeRecipientLinkSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopeRecipientSummary,
  inputs: ['canDone', 'canSendAnother', 'canView', 'endpoint', 'envelopeId']
})
@Component({
  selector: 'verdocs-envelope-recipient-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['canDone', 'canSendAnother', 'canView', 'endpoint', 'envelopeId'],
  outputs: ['another', 'view', 'next', 'sdkError'],
})
export class VerdocsEnvelopeRecipientSummary {
  protected el: HTMLVerdocsEnvelopeRecipientSummaryElement;
  @Output() another = new EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>();
  @Output() view = new EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>();
  @Output() next = new EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>();
  @Output() sdkError = new EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<IVerdocsEnvelopeRecipientSummarySDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopeRecipientSummaryCustomEvent } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsEnvelopeRecipientSummaryIEnvelope } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsEnvelopeRecipientSummarySDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopeRecipientSummary extends Components.VerdocsEnvelopeRecipientSummary {
  /**
   * Event fired when the user clicks Send Another to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  another: EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>;
  /**
   * Event fired when the user clicks Send Another to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  view: EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>;
  /**
   * Event fired when the user clicks Done to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  next: EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<{envelope: IVerdocsEnvelopeRecipientSummaryIEnvelope}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsEnvelopeRecipientSummaryCustomEvent<IVerdocsEnvelopeRecipientSummarySDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopeSidebar,
  inputs: ['endpoint', 'envelopeId']
})
@Component({
  selector: 'verdocs-envelope-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'envelopeId'],
  outputs: ['sdkError', 'envelopeUpdated', 'toggle', 'another'],
})
export class VerdocsEnvelopeSidebar {
  protected el: HTMLVerdocsEnvelopeSidebarElement;
  @Output() sdkError = new EventEmitter<VerdocsEnvelopeSidebarCustomEvent<IVerdocsEnvelopeSidebarSDKError>>();
  @Output() envelopeUpdated = new EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{endpoint: IVerdocsEnvelopeSidebarVerdocsEndpoint; envelope: IVerdocsEnvelopeSidebarIEnvelope; event: string}>>();
  @Output() toggle = new EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{open: boolean}>>();
  @Output() another = new EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{envelope: IVerdocsEnvelopeSidebarIEnvelope}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopeSidebarCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsEnvelopeSidebarSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsEnvelopeSidebarVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsEnvelopeSidebarIEnvelope } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopeSidebar extends Components.VerdocsEnvelopeSidebar {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsEnvelopeSidebarCustomEvent<IVerdocsEnvelopeSidebarSDKError>>;
  /**
   * Event fired when the envelope is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  envelopeUpdated: EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{endpoint: IVerdocsEnvelopeSidebarVerdocsEndpoint; envelope: IVerdocsEnvelopeSidebarIEnvelope; event: string}>>;
  /**
   * Event fired when the sidebar is opened or closed.
   */
  toggle: EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{open: boolean}>>;
  /**
   * Event fired when the user clicks Send Another in the Manage Recipients dialog. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  another: EventEmitter<VerdocsEnvelopeSidebarCustomEvent<{envelope: IVerdocsEnvelopeSidebarIEnvelope}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopeUpdateRecipient,
  inputs: ['endpoint', 'envelopeId', 'roleName']
})
@Component({
  selector: 'verdocs-envelope-update-recipient',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'envelopeId', 'roleName'],
  outputs: ['next', 'sdkError'],
})
export class VerdocsEnvelopeUpdateRecipient {
  protected el: HTMLVerdocsEnvelopeUpdateRecipientElement;
  @Output() next = new EventEmitter<VerdocsEnvelopeUpdateRecipientCustomEvent<{action: 'cancel' | 'save'; originalRecipient: IVerdocsEnvelopeUpdateRecipientIRecipient; updatedRecipient: IVerdocsEnvelopeUpdateRecipientIRecipient}>>();
  @Output() sdkError = new EventEmitter<VerdocsEnvelopeUpdateRecipientCustomEvent<IVerdocsEnvelopeUpdateRecipientSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopeUpdateRecipientCustomEvent } from '@verdocs/web-sdk/components';
import type { IRecipient as IVerdocsEnvelopeUpdateRecipientIRecipient } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsEnvelopeUpdateRecipientSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopeUpdateRecipient extends Components.VerdocsEnvelopeUpdateRecipient {
  /**
   * Event fired when the user clicks Done to proceed. It is up to the host application
to save any updates and proceed to the next step.
   */
  next: EventEmitter<VerdocsEnvelopeUpdateRecipientCustomEvent<{action: 'cancel' | 'save'; originalRecipient: IVerdocsEnvelopeUpdateRecipientIRecipient; updatedRecipient: IVerdocsEnvelopeUpdateRecipientIRecipient}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsEnvelopeUpdateRecipientCustomEvent<IVerdocsEnvelopeUpdateRecipientSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsEnvelopesList,
  inputs: ['endpoint', 'match', 'rowsPerPage', 'selectedPage', 'showPagination', 'sort', 'status', 'view']
})
@Component({
  selector: 'verdocs-envelopes-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'match', 'rowsPerPage', 'selectedPage', 'showPagination', 'sort', 'status', 'view'],
  outputs: ['changeView', 'changeStatus', 'changeSort', 'changeMatch', 'sdkError', 'viewEnvelope', 'finishEnvelope'],
})
export class VerdocsEnvelopesList {
  protected el: HTMLVerdocsEnvelopesListElement;
  @Output() changeView = new EventEmitter<VerdocsEnvelopesListCustomEvent<'all' | 'inbox' | 'sent' | 'completed' | 'action' | 'waiting'>>();
  @Output() changeStatus = new EventEmitter<VerdocsEnvelopesListCustomEvent<IVerdocsEnvelopesListTEnvelopeStatus | 'all'>>();
  @Output() changeSort = new EventEmitter<VerdocsEnvelopesListCustomEvent<'name' | 'created_at' | 'updated_at' | 'canceled_at' | 'status'>>();
  @Output() changeMatch = new EventEmitter<VerdocsEnvelopesListCustomEvent<string>>();
  @Output() sdkError = new EventEmitter<VerdocsEnvelopesListCustomEvent<IVerdocsEnvelopesListSDKError>>();
  @Output() viewEnvelope = new EventEmitter<VerdocsEnvelopesListCustomEvent<{endpoint: IVerdocsEnvelopesListVerdocsEndpoint; envelope: IVerdocsEnvelopesListIEnvelope}>>();
  @Output() finishEnvelope = new EventEmitter<VerdocsEnvelopesListCustomEvent<{endpoint: IVerdocsEnvelopesListVerdocsEndpoint; envelope: IVerdocsEnvelopesListIEnvelope}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsEnvelopesListCustomEvent } from '@verdocs/web-sdk/components';
import type { TEnvelopeStatus as IVerdocsEnvelopesListTEnvelopeStatus } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsEnvelopesListSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsEnvelopesListVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsEnvelopesListIEnvelope } from '@verdocs/web-sdk/components';

export declare interface VerdocsEnvelopesList extends Components.VerdocsEnvelopesList {
  /**
   * Event fired when the user changes their view. Host applications can use this to save the user's preferences.
   */
  changeView: EventEmitter<VerdocsEnvelopesListCustomEvent<'all' | 'inbox' | 'sent' | 'completed' | 'action' | 'waiting'>>;
  /**
   * Event fired when the user changes their status filter. Host applications can use this to save the user's preferences.
   */
  changeStatus: EventEmitter<VerdocsEnvelopesListCustomEvent<IVerdocsEnvelopesListTEnvelopeStatus | 'all'>>;
  /**
   * Event fired when the user changes their sort order. Host applications can use this to save the user's preferences.
   */
  changeSort: EventEmitter<VerdocsEnvelopesListCustomEvent<'name' | 'created_at' | 'updated_at' | 'canceled_at' | 'status'>>;
  /**
   * Event fired when the user changes the match filter. This is fired for every inputChange event (every character
typed). This event is provided for balance with the other events, but host applications should generally not
save this value. Users might appreciate applications remembering their sorting or filtering preferences, but
probably not their search terms.
   */
  changeMatch: EventEmitter<VerdocsEnvelopesListCustomEvent<string>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsEnvelopesListCustomEvent<IVerdocsEnvelopesListSDKError>>;
  /**
   * Event fired when the user clicks an activity entry. Typically the host application will use this to navigate
to the envelope detail view.
   */
  viewEnvelope: EventEmitter<VerdocsEnvelopesListCustomEvent<{endpoint: IVerdocsEnvelopesListVerdocsEndpoint; envelope: IVerdocsEnvelopesListIEnvelope}>>;
  /**
   * Event fired when the user clicks to finish the envelope.
   */
  finishEnvelope: EventEmitter<VerdocsEnvelopesListCustomEvent<{endpoint: IVerdocsEnvelopesListVerdocsEndpoint; envelope: IVerdocsEnvelopesListIEnvelope}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldAttachment,
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-attachment',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'attached', 'deleted'],
})
export class VerdocsFieldAttachment {
  protected el: HTMLVerdocsFieldAttachmentElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldAttachmentCustomEvent<{fieldName: string; field: IVerdocsFieldAttachmentITemplateField}>>();
  @Output() attached = new EventEmitter<VerdocsFieldAttachmentCustomEvent<IVerdocsFieldAttachmentISelectedFile>>();
  @Output() deleted = new EventEmitter<VerdocsFieldAttachmentCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldAttachmentCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldAttachmentITemplateField } from '@verdocs/web-sdk/components';
import type { ISelectedFile as IVerdocsFieldAttachmentISelectedFile } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldAttachment extends Components.VerdocsFieldAttachment {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldAttachmentCustomEvent<{fieldName: string; field: IVerdocsFieldAttachmentITemplateField}>>;
  /**
   * Event fired when a file is attached by the signer.
   */
  attached: EventEmitter<VerdocsFieldAttachmentCustomEvent<IVerdocsFieldAttachmentISelectedFile>>;
  /**
   * Event fired when the field is deleted. Note that this is for the FIELD (e.g. in
Build) not for any attachments (during signing).
   */
  deleted: EventEmitter<VerdocsFieldAttachmentCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldCheckbox,
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldCheckbox {
  protected el: HTMLVerdocsFieldCheckboxElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldCheckboxCustomEvent<{fieldName: string; field: IVerdocsFieldCheckboxITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldCheckboxCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldCheckboxCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldCheckboxITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldCheckbox extends Components.VerdocsFieldCheckbox {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldCheckboxCustomEvent<{fieldName: string; field: IVerdocsFieldCheckboxITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldCheckboxCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldDate,
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-date',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsPress', 'settingsChanged', 'deleted'],
})
export class VerdocsFieldDate {
  protected el: HTMLVerdocsFieldDateElement;
  @Output() settingsPress = new EventEmitter<VerdocsFieldDateCustomEvent<any>>();
  @Output() settingsChanged = new EventEmitter<VerdocsFieldDateCustomEvent<{fieldName: string; field: IVerdocsFieldDateITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldDateCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldDateCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldDateITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldDate extends Components.VerdocsFieldDate {
  /**
   * Event fired on every character entered into / deleted from the field.
   */
  settingsPress: EventEmitter<VerdocsFieldDateCustomEvent<any>>;
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldDateCustomEvent<{fieldName: string; field: IVerdocsFieldDateITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldDateCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldDropdown,
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['fieldChange', 'settingsChanged', 'deleted'],
})
export class VerdocsFieldDropdown {
  protected el: HTMLVerdocsFieldDropdownElement;
  @Output() fieldChange = new EventEmitter<VerdocsFieldDropdownCustomEvent<string>>();
  @Output() settingsChanged = new EventEmitter<VerdocsFieldDropdownCustomEvent<{fieldName: string; field: IVerdocsFieldDropdownITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldDropdownCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldDropdownCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldDropdownITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldDropdown extends Components.VerdocsFieldDropdown {
  /**
   * Event fired when the input field value changes. Note that this will only be fired on blur, tab-out, ENTER key press, etc.
It is generally the best event to subscribe to than `input` for most cases EXCEPT autocomplete fields that need to see every
keypress.
   */
  fieldChange: EventEmitter<VerdocsFieldDropdownCustomEvent<string>>;
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldDropdownCustomEvent<{fieldName: string; field: IVerdocsFieldDropdownITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldDropdownCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldInitial,
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'initialid', 'initials', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-initial',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'initialid', 'initials', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['adopt', 'exit', 'fieldChange', 'settingsChanged', 'settingsPress', 'deleted'],
})
export class VerdocsFieldInitial {
  protected el: HTMLVerdocsFieldInitialElement;
  @Output() adopt = new EventEmitter<VerdocsFieldInitialCustomEvent<string>>();
  @Output() exit = new EventEmitter<VerdocsFieldInitialCustomEvent<any>>();
  @Output() fieldChange = new EventEmitter<VerdocsFieldInitialCustomEvent<string>>();
  @Output() settingsChanged = new EventEmitter<VerdocsFieldInitialCustomEvent<{fieldName: string; field: IVerdocsFieldInitialITemplateField}>>();
  @Output() settingsPress = new EventEmitter<VerdocsFieldInitialCustomEvent<any>>();
  @Output() deleted = new EventEmitter<VerdocsFieldInitialCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldInitialCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldInitialITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldInitial extends Components.VerdocsFieldInitial {
  /**
   * Event emitted when an initial block is adopted by the user. The event detail will contain the base64 string of the initial image.
   */
  adopt: EventEmitter<VerdocsFieldInitialCustomEvent<string>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsFieldInitialCustomEvent<any>>;
  /**
   * Event fired when the input field value changes. Note that this will only be fired on blur, tab-out, ENTER key press, etc.
It is generally the best event to subscribe to than `input` for most cases EXCEPT autocomplete fields that need to see every
keypress.
   */
  fieldChange: EventEmitter<VerdocsFieldInitialCustomEvent<string>>;
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldInitialCustomEvent<{fieldName: string; field: IVerdocsFieldInitialITemplateField}>>;
  /**
   * Event fired on every character entered into / deleted from the field.
   */
  settingsPress: EventEmitter<VerdocsFieldInitialCustomEvent<any>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldInitialCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldPayment,
  inputs: ['currentInitial', 'currentInitialId', 'currentSignature', 'currentSignatureId', 'disabled', 'done', 'editable', 'field', 'fieldId', 'fieldname', 'fields', 'isPreview', 'moveable', 'pageNum', 'pagenumber', 'pdfPages', 'recipients', 'roleName', 'roleindex', 'selectedRoleName', 'signed', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-payment',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['currentInitial', 'currentInitialId', 'currentSignature', 'currentSignatureId', 'disabled', 'done', 'editable', 'field', 'fieldId', 'fieldname', 'fields', 'isPreview', 'moveable', 'pageNum', 'pagenumber', 'pdfPages', 'recipients', 'roleName', 'roleindex', 'selectedRoleName', 'signed', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldPayment {
  protected el: HTMLVerdocsFieldPaymentElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldPaymentCustomEvent<{fieldName: string; field: IVerdocsFieldPaymentITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldPaymentCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldPaymentCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldPaymentITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldPayment extends Components.VerdocsFieldPayment {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldPaymentCustomEvent<{fieldName: string; field: IVerdocsFieldPaymentITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldPaymentCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldRadio,
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'required', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-radio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'required', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldRadio {
  protected el: HTMLVerdocsFieldRadioElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldRadioCustomEvent<{fieldName: string; field: IVerdocsFieldRadioITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldRadioCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldRadioCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldRadioITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldRadio extends Components.VerdocsFieldRadio {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldRadioCustomEvent<{fieldName: string; field: IVerdocsFieldRadioITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldRadioCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldSignature,
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'name', 'pagenumber', 'signatureid', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-signature',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'name', 'pagenumber', 'signatureid', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['fieldChange', 'settingsPress', 'settingsChanged', 'deleted', 'adopt'],
})
export class VerdocsFieldSignature {
  protected el: HTMLVerdocsFieldSignatureElement;
  @Output() fieldChange = new EventEmitter<VerdocsFieldSignatureCustomEvent<string>>();
  @Output() settingsPress = new EventEmitter<VerdocsFieldSignatureCustomEvent<any>>();
  @Output() settingsChanged = new EventEmitter<VerdocsFieldSignatureCustomEvent<{fieldName: string; field: IVerdocsFieldSignatureITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldSignatureCustomEvent<{fieldName: string}>>();
  @Output() adopt = new EventEmitter<VerdocsFieldSignatureCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldSignatureCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldSignatureITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldSignature extends Components.VerdocsFieldSignature {
  /**
   * Event emitted when the field has changed.
   */
  fieldChange: EventEmitter<VerdocsFieldSignatureCustomEvent<string>>;
  /**
   * Event fired on every character entered into / deleted from the field.
   */
  settingsPress: EventEmitter<VerdocsFieldSignatureCustomEvent<any>>;
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldSignatureCustomEvent<{fieldName: string; field: IVerdocsFieldSignatureITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldSignatureCustomEvent<{fieldName: string}>>;

  adopt: EventEmitter<VerdocsFieldSignatureCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldTextarea,
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-textarea',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldTextarea {
  protected el: HTMLVerdocsFieldTextareaElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldTextareaCustomEvent<{fieldName: string; field: IVerdocsFieldTextareaITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldTextareaCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldTextareaCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldTextareaITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldTextarea extends Components.VerdocsFieldTextarea {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldTextareaCustomEvent<{fieldName: string; field: IVerdocsFieldTextareaITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldTextareaCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldTextbox,
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'multiline', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-textbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'endpoint', 'field', 'fieldname', 'isPreview', 'moveable', 'multiline', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldTextbox {
  protected el: HTMLVerdocsFieldTextboxElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldTextboxCustomEvent<{fieldName: string; field: IVerdocsFieldTextboxITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldTextboxCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldTextboxCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldTextboxITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldTextbox extends Components.VerdocsFieldTextbox {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldTextboxCustomEvent<{fieldName: string; field: IVerdocsFieldTextboxITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldTextboxCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFieldTimestamp,
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  methods: ['focusField', 'showSettingsPanel', 'hideSettingsPanel']
})
@Component({
  selector: 'verdocs-field-timestamp',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'done', 'editable', 'field', 'fieldname', 'isPreview', 'moveable', 'pagenumber', 'source', 'sourceid', 'xscale', 'yscale'],
  outputs: ['settingsChanged', 'deleted'],
})
export class VerdocsFieldTimestamp {
  protected el: HTMLVerdocsFieldTimestampElement;
  @Output() settingsChanged = new EventEmitter<VerdocsFieldTimestampCustomEvent<{fieldName: string; field: IVerdocsFieldTimestampITemplateField}>>();
  @Output() deleted = new EventEmitter<VerdocsFieldTimestampCustomEvent<{fieldName: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFieldTimestampCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsFieldTimestampITemplateField } from '@verdocs/web-sdk/components';

export declare interface VerdocsFieldTimestamp extends Components.VerdocsFieldTimestamp {
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsFieldTimestampCustomEvent<{fieldName: string; field: IVerdocsFieldTimestampITemplateField}>>;
  /**
   * Event fired when the field is deleted.
   */
  deleted: EventEmitter<VerdocsFieldTimestampCustomEvent<{fieldName: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFileChooser,
  inputs: ['endpoint']
})
@Component({
  selector: 'verdocs-file-chooser',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint'],
  outputs: ['fileSelected'],
})
export class VerdocsFileChooser {
  protected el: HTMLVerdocsFileChooserElement;
  @Output() fileSelected = new EventEmitter<VerdocsFileChooserCustomEvent<{file: File | null}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFileChooserCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsFileChooser extends Components.VerdocsFileChooser {
  /**
   * Event fired when a file has been selected. Note that the file may be null if the user is choosing a different file.
Host applications should use this event to enable/disable buttons to upload or otherwise process the selected file.
   */
  fileSelected: EventEmitter<VerdocsFileChooserCustomEvent<{file: File | null}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsFlag,
  inputs: ['label', 'showSkip', 'variant']
})
@Component({
  selector: 'verdocs-flag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['label', 'showSkip', 'variant'],
  outputs: ['skip', 'flagClick'],
})
export class VerdocsFlag {
  protected el: HTMLVerdocsFlagElement;
  @Output() skip = new EventEmitter<VerdocsFlagCustomEvent<void>>();
  @Output() flagClick = new EventEmitter<VerdocsFlagCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsFlagCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsFlag extends Components.VerdocsFlag {
  /**
   * Emitted when the "SKIP" link is clicked.
   */
  skip: EventEmitter<VerdocsFlagCustomEvent<void>>;
  /**
   * Emitted when the main flag body is clicked (e.g. to focus field).
   */
  flagClick: EventEmitter<VerdocsFlagCustomEvent<void>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsHelpIcon,
  inputs: ['icon', 'text']
})
@Component({
  selector: 'verdocs-help-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['icon', 'text'],
})
export class VerdocsHelpIcon {
  protected el: HTMLVerdocsHelpIconElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsHelpIcon extends Components.VerdocsHelpIcon {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsIdScanDialog,
  inputs: ['endpoint', 'recipient']
})
@Component({
  selector: 'verdocs-id-scan-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'recipient'],
  outputs: ['next', 'exit', 'verificationFailed'],
})
export class VerdocsIdScanDialog {
  protected el: HTMLVerdocsIdScanDialogElement;
  @Output() next = new EventEmitter<VerdocsIdScanDialogCustomEvent<{response: IVerdocsIdScanDialogISignerTokenResponse}>>();
  @Output() exit = new EventEmitter<VerdocsIdScanDialogCustomEvent<any>>();
  @Output() verificationFailed = new EventEmitter<VerdocsIdScanDialogCustomEvent<{message: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsIdScanDialogCustomEvent } from '@verdocs/web-sdk/components';
import type { ISignerTokenResponse as IVerdocsIdScanDialogISignerTokenResponse } from '@verdocs/web-sdk/components';

export declare interface VerdocsIdScanDialog extends Components.VerdocsIdScanDialog {

  next: EventEmitter<VerdocsIdScanDialogCustomEvent<{response: IVerdocsIdScanDialogISignerTokenResponse}>>;

  exit: EventEmitter<VerdocsIdScanDialogCustomEvent<any>>;

  verificationFailed: EventEmitter<VerdocsIdScanDialogCustomEvent<{message: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsInitialDialog,
  inputs: ['initials']
})
@Component({
  selector: 'verdocs-initial-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['initials'],
  outputs: ['next', 'exit'],
})
export class VerdocsInitialDialog {
  protected el: HTMLVerdocsInitialDialogElement;
  @Output() next = new EventEmitter<VerdocsInitialDialogCustomEvent<string>>();
  @Output() exit = new EventEmitter<VerdocsInitialDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsInitialDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsInitialDialog extends Components.VerdocsInitialDialog {
  /**
   * Fired when the user completes the dialog and clicks Adopt. The event detail will contain a base64-encoded string
representation of the initials adopted.
   */
  next: EventEmitter<VerdocsInitialDialogCustomEvent<string>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsInitialDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsKbaDialog,
  inputs: ['choices', 'helptext', 'helptitle', 'label', 'mode', 'placeholder', 'recipient', 'step', 'steps']
})
@Component({
  selector: 'verdocs-kba-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['choices', 'helptext', 'helptitle', 'label', 'mode', 'placeholder', 'recipient', 'step', 'steps'],
  outputs: ['exit', 'pinEntered', 'next'],
})
export class VerdocsKbaDialog {
  protected el: HTMLVerdocsKbaDialogElement;
  @Output() exit = new EventEmitter<VerdocsKbaDialogCustomEvent<any>>();
  @Output() pinEntered = new EventEmitter<VerdocsKbaDialogCustomEvent<IVerdocsKbaDialogstring | IRecipient>>();
  @Output() next = new EventEmitter<VerdocsKbaDialogCustomEvent<IVerdocsKbaDialogstring | IVerdocsKbaDialogIRecipient | string[]>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsKbaDialogCustomEvent } from '@verdocs/web-sdk/components';
import type { IRecipient as IVerdocsKbaDialogIRecipient } from '@verdocs/web-sdk/components';

export declare interface VerdocsKbaDialog extends Components.VerdocsKbaDialog {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsKbaDialogCustomEvent<any>>;
  /**
   * Event fired when the dialog is closed. The event data will contain the value selected,
or the new recipient details if the mode is 'identity'.
   */
  pinEntered: EventEmitter<VerdocsKbaDialogCustomEvent<IVerdocsKbaDialogstring | IRecipient>>;
  /**
   * Event fired when the dialog is closed. The event data will contain the value selected,
or the new recipient details if the mode is 'identity'.
   */
  next: EventEmitter<VerdocsKbaDialogCustomEvent<IVerdocsKbaDialogstring | IVerdocsKbaDialogIRecipient | string[]>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsLoader
})
@Component({
  selector: 'verdocs-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: [],
})
export class VerdocsLoader {
  protected el: HTMLVerdocsLoaderElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsLoader extends Components.VerdocsLoader {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsMenuPanel,
  inputs: ['overlay', 'side', 'width']
})
@Component({
  selector: 'verdocs-menu-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['overlay', 'side', 'width'],
  outputs: ['close'],
})
export class VerdocsMenuPanel {
  protected el: HTMLVerdocsMenuPanelElement;
  @Output() close = new EventEmitter<VerdocsMenuPanelCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsMenuPanelCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsMenuPanel extends Components.VerdocsMenuPanel {

  close: EventEmitter<VerdocsMenuPanelCustomEvent<void>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsMultiselect,
  inputs: ['label', 'options', 'placeholder', 'selectedOptions']
})
@Component({
  selector: 'verdocs-multiselect',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['label', 'options', 'placeholder', 'selectedOptions'],
  outputs: ['selectionChanged'],
})
export class VerdocsMultiselect {
  protected el: HTMLVerdocsMultiselectElement;
  @Output() selectionChanged = new EventEmitter<VerdocsMultiselectCustomEvent<{selectedOptions: string[]}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsMultiselectCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsMultiselect extends Components.VerdocsMultiselect {

  selectionChanged: EventEmitter<VerdocsMultiselectCustomEvent<{selectedOptions: string[]}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsOkDialog,
  inputs: ['buttonLabel', 'heading', 'message', 'showCancel']
})
@Component({
  selector: 'verdocs-ok-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['buttonLabel', 'heading', 'message', 'showCancel'],
  outputs: ['next', 'exit'],
})
export class VerdocsOkDialog {
  protected el: HTMLVerdocsOkDialogElement;
  @Output() next = new EventEmitter<VerdocsOkDialogCustomEvent<any>>();
  @Output() exit = new EventEmitter<VerdocsOkDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsOkDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsOkDialog extends Components.VerdocsOkDialog {
  /**
   * Event fired when the user clicks the OK button.
   */
  next: EventEmitter<VerdocsOkDialogCustomEvent<any>>;
  /**
   * Event fired when Cancel is pressed. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsOkDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsOrganizationCard,
  inputs: ['organization']
})
@Component({
  selector: 'verdocs-organization-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['organization'],
})
export class VerdocsOrganizationCard {
  protected el: HTMLVerdocsOrganizationCardElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsOrganizationCard extends Components.VerdocsOrganizationCard {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsOtpDialog,
  inputs: ['endpoint', 'method']
})
@Component({
  selector: 'verdocs-otp-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'method'],
  outputs: ['exit', 'next'],
})
export class VerdocsOtpDialog {
  protected el: HTMLVerdocsOtpDialogElement;
  @Output() exit = new EventEmitter<VerdocsOtpDialogCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsOtpDialogCustomEvent<{response: IVerdocsOtpDialogISignerTokenResponse}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsOtpDialogCustomEvent } from '@verdocs/web-sdk/components';
import type { ISignerTokenResponse as IVerdocsOtpDialogISignerTokenResponse } from '@verdocs/web-sdk/components';

export declare interface VerdocsOtpDialog extends Components.VerdocsOtpDialog {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsOtpDialogCustomEvent<any>>;
  /**
   * Event fired when the process has completed successfully.
   */
  next: EventEmitter<VerdocsOtpDialogCustomEvent<{response: IVerdocsOtpDialogISignerTokenResponse}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsPagination,
  inputs: ['itemCount', 'perPage', 'selectedPage']
})
@Component({
  selector: 'verdocs-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['itemCount', 'perPage', 'selectedPage'],
  outputs: ['selectPage'],
})
export class VerdocsPagination {
  protected el: HTMLVerdocsPaginationElement;
  @Output() selectPage = new EventEmitter<VerdocsPaginationCustomEvent<{selectedPage: number}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsPaginationCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsPagination extends Components.VerdocsPagination {
  /**
   * Event fired when the selected page changes. The new page number is included in the event.
   */
  selectPage: EventEmitter<VerdocsPaginationCustomEvent<{selectedPage: number}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsPasscodeDialog,
  inputs: ['endpoint']
})
@Component({
  selector: 'verdocs-passcode-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint'],
  outputs: ['exit', 'next'],
})
export class VerdocsPasscodeDialog {
  protected el: HTMLVerdocsPasscodeDialogElement;
  @Output() exit = new EventEmitter<VerdocsPasscodeDialogCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsPasscodeDialogCustomEvent<{response: IVerdocsPasscodeDialogISignerTokenResponse}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsPasscodeDialogCustomEvent } from '@verdocs/web-sdk/components';
import type { ISignerTokenResponse as IVerdocsPasscodeDialogISignerTokenResponse } from '@verdocs/web-sdk/components';

export declare interface VerdocsPasscodeDialog extends Components.VerdocsPasscodeDialog {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsPasscodeDialogCustomEvent<any>>;
  /**
   * Event fired when the process has completed successfully.
   */
  next: EventEmitter<VerdocsPasscodeDialogCustomEvent<{response: IVerdocsPasscodeDialogISignerTokenResponse}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsPortal,
  inputs: ['anchor', 'voffset']
})
@Component({
  selector: 'verdocs-portal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['anchor', 'voffset'],
  outputs: ['clickAway'],
})
export class VerdocsPortal {
  protected el: HTMLVerdocsPortalElement;
  @Output() clickAway = new EventEmitter<VerdocsPortalCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsPortalCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsPortal extends Components.VerdocsPortal {

  clickAway: EventEmitter<VerdocsPortalCustomEvent<void>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsPreview,
  inputs: ['contrast', 'endpoint', 'fieldStyle', 'templateId']
})
@Component({
  selector: 'verdocs-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['contrast', 'endpoint', 'fieldStyle', 'templateId'],
  outputs: ['sdkError'],
})
export class VerdocsPreview {
  protected el: HTMLVerdocsPreviewElement;
  @Output() sdkError = new EventEmitter<VerdocsPreviewCustomEvent<IVerdocsPreviewSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsPreviewCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsPreviewSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsPreview extends Components.VerdocsPreview {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsPreviewCustomEvent<IVerdocsPreviewSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsProgressBar,
  inputs: ['label', 'percent', 'showPercent']
})
@Component({
  selector: 'verdocs-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['label', 'percent', 'showPercent'],
})
export class VerdocsProgressBar {
  protected el: HTMLVerdocsProgressBarElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsProgressBar extends Components.VerdocsProgressBar {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsQuestionDialog,
  inputs: ['question']
})
@Component({
  selector: 'verdocs-question-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['question'],
  outputs: ['next', 'exit'],
})
export class VerdocsQuestionDialog {
  protected el: HTMLVerdocsQuestionDialogElement;
  @Output() next = new EventEmitter<VerdocsQuestionDialogCustomEvent<{question: string}>>();
  @Output() exit = new EventEmitter<VerdocsQuestionDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsQuestionDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsQuestionDialog extends Components.VerdocsQuestionDialog {
  /**
   * Event fired when the user clicks the OK button.
   */
  next: EventEmitter<VerdocsQuestionDialogCustomEvent<{question: string}>>;
  /**
   * Event fired when Cancel is pressed. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsQuestionDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsQuickFilter,
  inputs: ['label', 'options', 'placeholder', 'value']
})
@Component({
  selector: 'verdocs-quick-filter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['label', 'options', 'placeholder', 'value'],
  outputs: ['optionSelected'],
})
export class VerdocsQuickFilter {
  protected el: HTMLVerdocsQuickFilterElement;
  @Output() optionSelected = new EventEmitter<VerdocsQuickFilterCustomEvent<IVerdocsQuickFilterIFilterOption>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsQuickFilterCustomEvent } from '@verdocs/web-sdk/components';
import type { IFilterOption as IVerdocsQuickFilterIFilterOption } from '@verdocs/web-sdk/components';

export declare interface VerdocsQuickFilter extends Components.VerdocsQuickFilter {
  /**
   * Event fired when a menu option is clicked.
Web Component events need to be "composed" to cross the Shadow DOM and be received by parent frameworks.
   */
  optionSelected: EventEmitter<VerdocsQuickFilterCustomEvent<IVerdocsQuickFilterIFilterOption>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsQuickFunctions,
  inputs: ['endpoint']
})
@Component({
  selector: 'verdocs-quick-functions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint'],
  outputs: ['createTemplate', 'createDocument'],
})
export class VerdocsQuickFunctions {
  protected el: HTMLVerdocsQuickFunctionsElement;
  @Output() createTemplate = new EventEmitter<VerdocsQuickFunctionsCustomEvent<any>>();
  @Output() createDocument = new EventEmitter<VerdocsQuickFunctionsCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsQuickFunctionsCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsQuickFunctions extends Components.VerdocsQuickFunctions {
  /**
   * Event fired when an entry is clicked.
   */
  createTemplate: EventEmitter<VerdocsQuickFunctionsCustomEvent<any>>;
  /**
   * Event fired when an entry is clicked.
   */
  createDocument: EventEmitter<VerdocsQuickFunctionsCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsRadioButton,
  inputs: ['checked', 'disabled', 'name', 'value']
})
@Component({
  selector: 'verdocs-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'name', 'value'],
})
export class VerdocsRadioButton {
  protected el: HTMLVerdocsRadioButtonElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsRadioButton extends Components.VerdocsRadioButton {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSearchBox,
  inputs: ['endpoint', 'grabsFocus', 'placeholder', 'query', 'type'],
  methods: ['focusField']
})
@Component({
  selector: 'verdocs-search-box',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'grabsFocus', 'placeholder', 'query', 'type'],
  outputs: ['searchClicked', 'typeChanged', 'queryChanged'],
})
export class VerdocsSearchBox {
  protected el: HTMLVerdocsSearchBoxElement;
  @Output() searchClicked = new EventEmitter<VerdocsSearchBoxCustomEvent<IVerdocsSearchBoxISearchEvent>>();
  @Output() typeChanged = new EventEmitter<VerdocsSearchBoxCustomEvent<IVerdocsSearchBoxTContentType>>();
  @Output() queryChanged = new EventEmitter<VerdocsSearchBoxCustomEvent<string>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSearchBoxCustomEvent } from '@verdocs/web-sdk/components';
import type { ISearchEvent as IVerdocsSearchBoxISearchEvent } from '@verdocs/web-sdk/components';
import type { TContentType as IVerdocsSearchBoxTContentType } from '@verdocs/web-sdk/components';

export declare interface VerdocsSearchBox extends Components.VerdocsSearchBox {
  /**
   * Event fired when the user changes the type.
   */
  searchClicked: EventEmitter<VerdocsSearchBoxCustomEvent<IVerdocsSearchBoxISearchEvent>>;
  /**
   * Event fired when the user changes the type.
   */
  typeChanged: EventEmitter<VerdocsSearchBoxCustomEvent<IVerdocsSearchBoxTContentType>>;
  /**
   * Event fired when the user changes the query string.
   */
  queryChanged: EventEmitter<VerdocsSearchBoxCustomEvent<string>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSearchTabs
})
@Component({
  selector: 'verdocs-search-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: [],
})
export class VerdocsSearchTabs {
  protected el: HTMLVerdocsSearchTabsElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsSearchTabs extends Components.VerdocsSearchTabs {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSelectInput,
  inputs: ['disabled', 'label', 'options', 'value']
})
@Component({
  selector: 'verdocs-select-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'label', 'options', 'value'],
})
export class VerdocsSelectInput {
  protected el: HTMLVerdocsSelectInputElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsSelectInput extends Components.VerdocsSelectInput {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSend,
  inputs: ['brandKey', 'endpoint', 'environment', 'showCancel', 'templateId'],
  methods: ['reset']
})
@Component({
  selector: 'verdocs-send',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['brandKey', 'endpoint', 'environment', 'showCancel', 'templateId'],
  outputs: ['beforeSend', 'send', 'exit', 'sdkError', 'searchContacts'],
})
export class VerdocsSend {
  protected el: HTMLVerdocsSendElement;
  @Output() beforeSend = new EventEmitter<VerdocsSendCustomEvent<IVerdocsSendISendEventDetail>>();
  @Output() send = new EventEmitter<VerdocsSendCustomEvent<IVerdocsSendISentEventDetail>>();
  @Output() exit = new EventEmitter<VerdocsSendCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsSendCustomEvent<IVerdocsSendSDKError>>();
  @Output() searchContacts = new EventEmitter<VerdocsSendCustomEvent<IVerdocsSendIContactSearchEvent>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSendCustomEvent } from '@verdocs/web-sdk/components';
import type { ISendEventDetail as IVerdocsSendISendEventDetail } from '@verdocs/web-sdk/components';
import type { ISentEventDetail as IVerdocsSendISentEventDetail } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsSendSDKError } from '@verdocs/web-sdk/components';
import type { IContactSearchEvent as IVerdocsSendIContactSearchEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsSend extends Components.VerdocsSend {
  /**
   * The user is sending an envelope the form and clicked send.
   */
  beforeSend: EventEmitter<VerdocsSendCustomEvent<IVerdocsSendISendEventDetail>>;
  /**
   * The user completed the form and clicked send.
   */
  send: EventEmitter<VerdocsSendCustomEvent<IVerdocsSendISentEventDetail>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsSendCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsSendCustomEvent<IVerdocsSendSDKError>>;
  /**
   * Event fired when the user enters text in a search field. The parent application may use this to update
the `contactSuggestions` property.
   */
  searchContacts: EventEmitter<VerdocsSendCustomEvent<IVerdocsSendIContactSearchEvent>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSign,
  inputs: ['endpoint', 'envelopeId', 'headerTargetId', 'inviteCode', 'roleId', 'toolbarStyle']
})
@Component({
  selector: 'verdocs-sign',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'envelopeId', 'headerTargetId', 'inviteCode', 'roleId', 'toolbarStyle'],
  outputs: ['sdkError', 'envelopeLoaded', 'envelopeUpdated', 'fieldNotVisible'],
})
export class VerdocsSign {
  protected el: HTMLVerdocsSignElement;
  @Output() sdkError = new EventEmitter<VerdocsSignCustomEvent<IVerdocsSignSDKError>>();
  @Output() envelopeLoaded = new EventEmitter<VerdocsSignCustomEvent<{endpoint: IVerdocsSignVerdocsEndpoint; envelope: IVerdocsSignIEnvelope}>>();
  @Output() envelopeUpdated = new EventEmitter<VerdocsSignCustomEvent<{endpoint: IVerdocsSignVerdocsEndpoint; envelope: IVerdocsSignIEnvelope; event: string}>>();
  @Output() fieldNotVisible = new EventEmitter<VerdocsSignCustomEvent<IVerdocsSignIFieldNotVisible>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSignCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsSignSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsSignVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsSignIEnvelope } from '@verdocs/web-sdk/components';
import type { IFieldNotVisible as IVerdocsSignIFieldNotVisible } from '@verdocs/web-sdk/components';

export declare interface VerdocsSign extends Components.VerdocsSign {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsSignCustomEvent<IVerdocsSignSDKError>>;
  /**
   * Event fired when the envelope is loaded for the first time.
   */
  envelopeLoaded: EventEmitter<VerdocsSignCustomEvent<{endpoint: IVerdocsSignVerdocsEndpoint; envelope: IVerdocsSignIEnvelope}>>;
  /**
   * Event fired when the envelope is updated in any way.
   */
  envelopeUpdated: EventEmitter<VerdocsSignCustomEvent<{endpoint: IVerdocsSignVerdocsEndpoint; envelope: IVerdocsSignIEnvelope; event: string}>>;
  /**
   * Event fired when one of the signer's fields doesn't appear on its page, with where it should have been. Never includes values.
   */
  fieldNotVisible: EventEmitter<VerdocsSignCustomEvent<IVerdocsSignIFieldNotVisible>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSignFooter,
  inputs: ['brand', 'endpoint', 'envelopeId', 'isDone']
})
@Component({
  selector: 'verdocs-sign-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['brand', 'endpoint', 'envelopeId', 'isDone'],
  outputs: ['askQuestion', 'decline', 'finishLater', 'sdkError'],
})
export class VerdocsSignFooter {
  protected el: HTMLVerdocsSignFooterElement;
  @Output() askQuestion = new EventEmitter<VerdocsSignFooterCustomEvent<{question: string}>>();
  @Output() decline = new EventEmitter<VerdocsSignFooterCustomEvent<any>>();
  @Output() finishLater = new EventEmitter<VerdocsSignFooterCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsSignFooterCustomEvent<IVerdocsSignFooterSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSignFooterCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsSignFooterSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsSignFooter extends Components.VerdocsSignFooter {
  /**
   * Event fired if the user asks the sender a question. The parent component is responsible for handling this.
   */
  askQuestion: EventEmitter<VerdocsSignFooterCustomEvent<{question: string}>>;
  /**
   * Event fired if the user asks the sender a question. The parent component is responsible for handling this.
   */
  decline: EventEmitter<VerdocsSignFooterCustomEvent<any>>;
  /**
   * Event fired if the user asks the sender a question. The parent component is responsible for handling this.
   */
  finishLater: EventEmitter<VerdocsSignFooterCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsSignFooterCustomEvent<IVerdocsSignFooterSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSignatureDialog,
  inputs: ['name']
})
@Component({
  selector: 'verdocs-signature-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['name'],
  outputs: ['next', 'exit'],
})
export class VerdocsSignatureDialog {
  protected el: HTMLVerdocsSignatureDialogElement;
  @Output() next = new EventEmitter<VerdocsSignatureDialogCustomEvent<string>>();
  @Output() exit = new EventEmitter<VerdocsSignatureDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSignatureDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsSignatureDialog extends Components.VerdocsSignatureDialog {
  /**
   * Fired when the user completes the dialog and clicks Adopt. The event detail will contain a base64-encoded string
representation of the signature adopted.
   */
  next: EventEmitter<VerdocsSignatureDialogCustomEvent<string>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsSignatureDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSigningProgress,
  inputs: ['fields', 'focusedField', 'mode', 'recipientFields']
})
@Component({
  selector: 'verdocs-signing-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['fields', 'focusedField', 'mode', 'recipientFields'],
  outputs: ['started', 'next', 'previous', 'exit'],
})
export class VerdocsSigningProgress {
  protected el: HTMLVerdocsSigningProgressElement;
  @Output() started = new EventEmitter<VerdocsSigningProgressCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsSigningProgressCustomEvent<any>>();
  @Output() previous = new EventEmitter<VerdocsSigningProgressCustomEvent<any>>();
  @Output() exit = new EventEmitter<VerdocsSigningProgressCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSigningProgressCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsSigningProgress extends Components.VerdocsSigningProgress {
  /**
   * Emitted when user clicks Start
   */
  started: EventEmitter<VerdocsSigningProgressCustomEvent<any>>;
  /**
   * Emitted when user clicks Next
   */
  next: EventEmitter<VerdocsSigningProgressCustomEvent<any>>;
  /**
   * Emitted when user clicks Previous
   */
  previous: EventEmitter<VerdocsSigningProgressCustomEvent<any>>;
  /**
   * Emitted when user clicks Submit
   */
  exit: EventEmitter<VerdocsSigningProgressCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSpinner,
  inputs: ['mode', 'size']
})
@Component({
  selector: 'verdocs-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['mode', 'size'],
})
export class VerdocsSpinner {
  protected el: HTMLVerdocsSpinnerElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsSpinner extends Components.VerdocsSpinner {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsStatusIndicator,
  inputs: ['envelope', 'size', 'status', 'theme']
})
@Component({
  selector: 'verdocs-status-indicator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['envelope', 'size', 'status', 'theme'],
})
export class VerdocsStatusIndicator {
  protected el: HTMLVerdocsStatusIndicatorElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsStatusIndicator extends Components.VerdocsStatusIndicator {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsSwitch,
  inputs: ['checked', 'disabled', 'theme']
})
@Component({
  selector: 'verdocs-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'theme'],
  outputs: ['checkedChange'],
})
export class VerdocsSwitch {
  protected el: HTMLVerdocsSwitchElement;
  @Output() checkedChange = new EventEmitter<VerdocsSwitchCustomEvent<boolean>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsSwitchCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsSwitch extends Components.VerdocsSwitch {

  checkedChange: EventEmitter<VerdocsSwitchCustomEvent<boolean>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTable,
  inputs: ['columns', 'data']
})
@Component({
  selector: 'verdocs-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['columns', 'data'],
  outputs: ['colHeaderClick', 'rowClick'],
})
export class VerdocsTable {
  protected el: HTMLVerdocsTableElement;
  @Output() colHeaderClick = new EventEmitter<VerdocsTableCustomEvent<{col: IVerdocsTableIColumn}>>();
  @Output() rowClick = new EventEmitter<VerdocsTableCustomEvent<{row: any}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTableCustomEvent } from '@verdocs/web-sdk/components';
import type { IColumn as IVerdocsTableIColumn } from '@verdocs/web-sdk/components';

export declare interface VerdocsTable extends Components.VerdocsTable {
  /**
   * Event fired when the user clicks a column header. This may be used to manage sorting options.
   */
  colHeaderClick: EventEmitter<VerdocsTableCustomEvent<{col: IVerdocsTableIColumn}>>;
  /**
   * Event fired when the user clicks a row.
   */
  rowClick: EventEmitter<VerdocsTableCustomEvent<{row: any}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTabs,
  inputs: ['selectedTab', 'tabs']
})
@Component({
  selector: 'verdocs-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['selectedTab', 'tabs'],
  outputs: ['selectTab'],
})
export class VerdocsTabs {
  protected el: HTMLVerdocsTabsElement;
  @Output() selectTab = new EventEmitter<VerdocsTabsCustomEvent<{tab: IVerdocsTabsITab; index: number}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTabsCustomEvent } from '@verdocs/web-sdk/components';
import type { ITab as IVerdocsTabsITab } from '@verdocs/web-sdk/components';

export declare interface VerdocsTabs extends Components.VerdocsTabs {
  /**
   * Event fired when the user clicks a template to view it. Typically the host application will use this to navigate
to the template preview. This is also fired when the user selects "Preview/Send" fropm the dropdown menu.
   */
  selectTab: EventEmitter<VerdocsTabsCustomEvent<{tab: IVerdocsTabsITab; index: number}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateAttachments,
  inputs: ['endpoint', 'templateId']
})
@Component({
  selector: 'verdocs-template-attachments',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'templateId'],
  outputs: ['exit', 'next', 'templateUpdated', 'sdkError'],
})
export class VerdocsTemplateAttachments {
  protected el: HTMLVerdocsTemplateAttachmentsElement;
  @Output() exit = new EventEmitter<VerdocsTemplateAttachmentsCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsTemplateAttachmentsCustomEvent<{template: IVerdocsTemplateAttachmentsITemplate}>>();
  @Output() templateUpdated = new EventEmitter<VerdocsTemplateAttachmentsCustomEvent<{endpoint: IVerdocsTemplateAttachmentsVerdocsEndpoint; template: IVerdocsTemplateAttachmentsITemplate; event: string}>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateAttachmentsCustomEvent<IVerdocsTemplateAttachmentsSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateAttachmentsCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsTemplateAttachmentsITemplate } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplateAttachmentsVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateAttachmentsSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateAttachments extends Components.VerdocsTemplateAttachments {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsTemplateAttachmentsCustomEvent<any>>;
  /**
   * Event fired when the user clicks the next button.
   */
  next: EventEmitter<VerdocsTemplateAttachmentsCustomEvent<{template: IVerdocsTemplateAttachmentsITemplate}>>;
  /**
   * Event fired when the user updates the template.
   */
  templateUpdated: EventEmitter<VerdocsTemplateAttachmentsCustomEvent<{endpoint: IVerdocsTemplateAttachmentsVerdocsEndpoint; template: IVerdocsTemplateAttachmentsITemplate; event: string}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateAttachmentsCustomEvent<IVerdocsTemplateAttachmentsSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateBuildTabs,
  inputs: ['endpoint', 'step', 'templateId']
})
@Component({
  selector: 'verdocs-template-build-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'step', 'templateId'],
  outputs: ['sdkError', 'stepChanged'],
})
export class VerdocsTemplateBuildTabs {
  protected el: HTMLVerdocsTemplateBuildTabsElement;
  @Output() sdkError = new EventEmitter<VerdocsTemplateBuildTabsCustomEvent<IVerdocsTemplateBuildTabsSDKError>>();
  @Output() stepChanged = new EventEmitter<VerdocsTemplateBuildTabsCustomEvent<IVerdocsTemplateBuildTabsTVerdocsBuildStep>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateBuildTabsCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateBuildTabsSDKError } from '@verdocs/web-sdk/components';
import type { TVerdocsBuildStep as IVerdocsTemplateBuildTabsTVerdocsBuildStep } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateBuildTabs extends Components.VerdocsTemplateBuildTabs {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateBuildTabsCustomEvent<IVerdocsTemplateBuildTabsSDKError>>;
  /**
   * Event fired when the user selects a different step.
   */
  stepChanged: EventEmitter<VerdocsTemplateBuildTabsCustomEvent<IVerdocsTemplateBuildTabsTVerdocsBuildStep>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateCard,
  inputs: ['template']
})
@Component({
  selector: 'verdocs-template-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['template'],
})
export class VerdocsTemplateCard {
  protected el: HTMLVerdocsTemplateCardElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsTemplateCard extends Components.VerdocsTemplateCard {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateCreate,
  inputs: ['endpoint', 'maxSize']
})
@Component({
  selector: 'verdocs-template-create',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'maxSize'],
  outputs: ['exit', 'next', 'sdkError', 'templateCreated'],
})
export class VerdocsTemplateCreate {
  protected el: HTMLVerdocsTemplateCreateElement;
  @Output() exit = new EventEmitter<VerdocsTemplateCreateCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsTemplateCreateCustomEvent<IVerdocsTemplateCreateITemplate>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateCreateCustomEvent<IVerdocsTemplateCreateSDKError>>();
  @Output() templateCreated = new EventEmitter<VerdocsTemplateCreateCustomEvent<{endpoint: IVerdocsTemplateCreateVerdocsEndpoint; template: IVerdocsTemplateCreateITemplate; templateId: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateCreateCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsTemplateCreateITemplate } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateCreateSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplateCreateVerdocsEndpoint } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateCreate extends Components.VerdocsTemplateCreate {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsTemplateCreateCustomEvent<any>>;
  /**
   * Event fired when the user changes the type.
   */
  next: EventEmitter<VerdocsTemplateCreateCustomEvent<IVerdocsTemplateCreateITemplate>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateCreateCustomEvent<IVerdocsTemplateCreateSDKError>>;
  /**
   * Event fired when the user updates the template.
   */
  templateCreated: EventEmitter<VerdocsTemplateCreateCustomEvent<{endpoint: IVerdocsTemplateCreateVerdocsEndpoint; template: IVerdocsTemplateCreateITemplate; templateId: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateDocumentPage,
  inputs: ['disabled', 'documentId', 'done', 'editable', 'endpoint', 'layers', 'pageNumber', 'templateId', 'virtualHeight', 'virtualWidth']
})
@Component({
  selector: 'verdocs-template-document-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'documentId', 'done', 'editable', 'endpoint', 'layers', 'pageNumber', 'templateId', 'virtualHeight', 'virtualWidth'],
  outputs: ['pageRendered'],
})
export class VerdocsTemplateDocumentPage {
  protected el: HTMLVerdocsTemplateDocumentPageElement;
  @Output() pageRendered = new EventEmitter<VerdocsTemplateDocumentPageCustomEvent<IVerdocsTemplateDocumentPageIDocumentPageInfo>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateDocumentPageCustomEvent } from '@verdocs/web-sdk/components';
import type { IDocumentPageInfo as IVerdocsTemplateDocumentPageIDocumentPageInfo } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateDocumentPage extends Components.VerdocsTemplateDocumentPage {
  /**
   * Fired when a page has been rendered. This is also fired when the page is resized.
   */
  pageRendered: EventEmitter<VerdocsTemplateDocumentPageCustomEvent<IVerdocsTemplateDocumentPageIDocumentPageInfo>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateFieldProperties,
  inputs: ['endpoint', 'fieldName', 'helpText', 'templateId']
})
@Component({
  selector: 'verdocs-template-field-properties',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'fieldName', 'helpText', 'templateId'],
  outputs: ['close', 'delete', 'settingsChanged', 'sdkError'],
})
export class VerdocsTemplateFieldProperties {
  protected el: HTMLVerdocsTemplateFieldPropertiesElement;
  @Output() close = new EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<any>>();
  @Output() delete = new EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<{templateId: string; roleName: string}>>();
  @Output() settingsChanged = new EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<{fieldName: string; field: IVerdocsTemplateFieldPropertiesITemplateField}>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<IVerdocsTemplateFieldPropertiesSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateFieldPropertiesCustomEvent } from '@verdocs/web-sdk/components';
import type { ITemplateField as IVerdocsTemplateFieldPropertiesITemplateField } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateFieldPropertiesSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateFieldProperties extends Components.VerdocsTemplateFieldProperties {
  /**
   * Event fired when the user cancels the dialog.
   */
  close: EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<any>>;
  /**
   * Event fired when the user deletes the role. The parent should update its UI to reflect the removal. When this event is emitted,
the role will have already been deleted server-side.
   */
  delete: EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<{templateId: string; roleName: string}>>;
  /**
   * Event fired when the field's settings are changed.
   */
  settingsChanged: EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<{fieldName: string; field: IVerdocsTemplateFieldPropertiesITemplateField}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateFieldPropertiesCustomEvent<IVerdocsTemplateFieldPropertiesSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateFields,
  inputs: ['endpoint', 'templateId', 'toolbarTargetId']
})
@Component({
  selector: 'verdocs-template-fields',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'templateId', 'toolbarTargetId'],
  outputs: ['sdkError', 'templateUpdated'],
})
export class VerdocsTemplateFields {
  protected el: HTMLVerdocsTemplateFieldsElement;
  @Output() sdkError = new EventEmitter<VerdocsTemplateFieldsCustomEvent<IVerdocsTemplateFieldsSDKError>>();
  @Output() templateUpdated = new EventEmitter<VerdocsTemplateFieldsCustomEvent<{endpoint: IVerdocsTemplateFieldsVerdocsEndpoint; template: IVerdocsTemplateFieldsITemplate; event: 'added-field' | 'updated-field' | 'deleted-field'}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateFieldsCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateFieldsSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplateFieldsVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsTemplateFieldsITemplate } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateFields extends Components.VerdocsTemplateFields {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateFieldsCustomEvent<IVerdocsTemplateFieldsSDKError>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  templateUpdated: EventEmitter<VerdocsTemplateFieldsCustomEvent<{endpoint: IVerdocsTemplateFieldsVerdocsEndpoint; template: IVerdocsTemplateFieldsITemplate; event: 'added-field' | 'updated-field' | 'deleted-field'}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateRoleProperties,
  inputs: ['endpoint', 'roleName', 'templateId']
})
@Component({
  selector: 'verdocs-template-role-properties',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'roleName', 'templateId'],
  outputs: ['close', 'delete', 'sdkError'],
})
export class VerdocsTemplateRoleProperties {
  protected el: HTMLVerdocsTemplateRolePropertiesElement;
  @Output() close = new EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<any>>();
  @Output() delete = new EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<{templateId: string; roleName: string}>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<IVerdocsTemplateRolePropertiesSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateRolePropertiesCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateRolePropertiesSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateRoleProperties extends Components.VerdocsTemplateRoleProperties {
  /**
   * Event fired when the user cancels the dialog.
   */
  close: EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<any>>;
  /**
   * Event fired when the user deletes the role. The parent should update its UI to reflect the removal. When this event is emitted,
the role will have already been deleted server-side.
   */
  delete: EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<{templateId: string; roleName: string}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateRolePropertiesCustomEvent<IVerdocsTemplateRolePropertiesSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateRoles,
  inputs: ['endpoint', 'templateId']
})
@Component({
  selector: 'verdocs-template-roles',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'templateId'],
  outputs: ['next', 'exit', 'sdkError', 'rolesUpdated'],
})
export class VerdocsTemplateRoles {
  protected el: HTMLVerdocsTemplateRolesElement;
  @Output() next = new EventEmitter<VerdocsTemplateRolesCustomEvent<any>>();
  @Output() exit = new EventEmitter<VerdocsTemplateRolesCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateRolesCustomEvent<IVerdocsTemplateRolesSDKError>>();
  @Output() rolesUpdated = new EventEmitter<VerdocsTemplateRolesCustomEvent<{endpoint: IVerdocsTemplateRolesVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsTemplateRolesIRole[]}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateRolesCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateRolesSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplateRolesVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { IRole as IVerdocsTemplateRolesIRole } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateRoles extends Components.VerdocsTemplateRoles {
  /**
   * Event fired when the user clicks to proceed.
   */
  next: EventEmitter<VerdocsTemplateRolesCustomEvent<any>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsTemplateRolesCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateRolesCustomEvent<IVerdocsTemplateRolesSDKError>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  rolesUpdated: EventEmitter<VerdocsTemplateRolesCustomEvent<{endpoint: IVerdocsTemplateRolesVerdocsEndpoint; templateId: string; event: 'added' | 'deleted' | 'updated'; roles: IVerdocsTemplateRolesIRole[]}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateSettings,
  inputs: ['endpoint', 'templateId']
})
@Component({
  selector: 'verdocs-template-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'templateId'],
  outputs: ['next', 'exit', 'sdkError', 'templateUpdated'],
})
export class VerdocsTemplateSettings {
  protected el: HTMLVerdocsTemplateSettingsElement;
  @Output() next = new EventEmitter<VerdocsTemplateSettingsCustomEvent<any>>();
  @Output() exit = new EventEmitter<VerdocsTemplateSettingsCustomEvent<any>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateSettingsCustomEvent<IVerdocsTemplateSettingsSDKError>>();
  @Output() templateUpdated = new EventEmitter<VerdocsTemplateSettingsCustomEvent<{endpoint: IVerdocsTemplateSettingsVerdocsEndpoint; template: IVerdocsTemplateSettingsITemplate; event: string}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateSettingsCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateSettingsSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplateSettingsVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsTemplateSettingsITemplate } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateSettings extends Components.VerdocsTemplateSettings {
  /**
   * Event fired when the user clicks to proceed.
   */
  next: EventEmitter<VerdocsTemplateSettingsCustomEvent<any>>;
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsTemplateSettingsCustomEvent<any>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateSettingsCustomEvent<IVerdocsTemplateSettingsSDKError>>;
  /**
   * Event fired when the template is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  templateUpdated: EventEmitter<VerdocsTemplateSettingsCustomEvent<{endpoint: IVerdocsTemplateSettingsVerdocsEndpoint; template: IVerdocsTemplateSettingsITemplate; event: string}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateStar,
  inputs: ['endpoint', 'template']
})
@Component({
  selector: 'verdocs-template-star',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['endpoint', 'template'],
  outputs: ['starChange', 'sdkError'],
})
export class VerdocsTemplateStar {
  protected el: HTMLVerdocsTemplateStarElement;
  @Output() starChange = new EventEmitter<VerdocsTemplateStarCustomEvent<{templateId: string; starred: boolean; count: number}>>();
  @Output() sdkError = new EventEmitter<VerdocsTemplateStarCustomEvent<IVerdocsTemplateStarSDKError>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplateStarCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplateStarSDKError } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplateStar extends Components.VerdocsTemplateStar {
  /**
   * Event fired when the user toggles the star on or off. The event detail will contain
the new "starred" status and count.
   */
  starChange: EventEmitter<VerdocsTemplateStarCustomEvent<{templateId: string; starred: boolean; count: number}>>;
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplateStarCustomEvent<IVerdocsTemplateStarSDKError>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplateTags,
  inputs: ['tags']
})
@Component({
  selector: 'verdocs-template-tags',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['tags'],
})
export class VerdocsTemplateTags {
  protected el: HTMLVerdocsTemplateTagsElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsTemplateTags extends Components.VerdocsTemplateTags {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTemplatesList,
  inputs: ['allowedActions', 'endpoint', 'name', 'rowsPerPage', 'selectedPage', 'showPagination', 'sort', 'starred', 'visibility']
})
@Component({
  selector: 'verdocs-templates-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['allowedActions', 'endpoint', 'name', 'rowsPerPage', 'selectedPage', 'showPagination', 'sort', 'starred', 'visibility'],
  outputs: ['sdkError', 'viewTemplate', 'signNow', 'submittedData', 'editTemplate', 'templateDeleted', 'changeSort', 'changeVisibility', 'changeStarred', 'changeName'],
})
export class VerdocsTemplatesList {
  protected el: HTMLVerdocsTemplatesListElement;
  @Output() sdkError = new EventEmitter<VerdocsTemplatesListCustomEvent<IVerdocsTemplatesListSDKError>>();
  @Output() viewTemplate = new EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>();
  @Output() signNow = new EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>();
  @Output() submittedData = new EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>();
  @Output() editTemplate = new EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>();
  @Output() templateDeleted = new EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>();
  @Output() changeSort = new EventEmitter<VerdocsTemplatesListCustomEvent<string>>();
  @Output() changeVisibility = new EventEmitter<VerdocsTemplatesListCustomEvent<'private_shared' | 'private' | 'shared' | 'public'>>();
  @Output() changeStarred = new EventEmitter<VerdocsTemplatesListCustomEvent<'all' | 'starred' | 'unstarred'>>();
  @Output() changeName = new EventEmitter<VerdocsTemplatesListCustomEvent<string>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsTemplatesListCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsTemplatesListSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsTemplatesListVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { ITemplate as IVerdocsTemplatesListITemplate } from '@verdocs/web-sdk/components';

export declare interface VerdocsTemplatesList extends Components.VerdocsTemplatesList {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsTemplatesListCustomEvent<IVerdocsTemplatesListSDKError>>;
  /**
   * Event fired when the user clicks a template to view it. Typically the host application will use this to navigate
to the template preview. This is also fired when the user selects "Preview/Send" fropm the dropdown menu.
   */
  viewTemplate: EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>;
  /**
   * Event fired when the user clicks to sign a template now.
   */
  signNow: EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>;
  /**
   * Event fired when the user clicks to sign a template now.
   */
  submittedData: EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>;
  /**
   * Event fired when the user chooses the Edit option from the dropdown menu.
   */
  editTemplate: EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>;
  /**
   * Event fired when the user chooses the Delete option from the dropdown menu. When this is fired, the template
will already have been deleted. The host application should remove it from the list or refresh the list.
   */
  templateDeleted: EventEmitter<VerdocsTemplatesListCustomEvent<{endpoint: IVerdocsTemplatesListVerdocsEndpoint; template: IVerdocsTemplatesListITemplate}>>;
  /**
   * Event fired when the user changes their sort order. Host applications can use this to save the user's preferences.
   */
  changeSort: EventEmitter<VerdocsTemplatesListCustomEvent<string>>;
  /**
   * Event fired when the user changes their sort order. Host applications can use this to save the user's preferences.
   */
  changeVisibility: EventEmitter<VerdocsTemplatesListCustomEvent<'private_shared' | 'private' | 'shared' | 'public'>>;
  /**
   * Event fired when the user changes their sort order. Host applications can use this to save the user's preferences.
   */
  changeStarred: EventEmitter<VerdocsTemplatesListCustomEvent<'all' | 'starred' | 'unstarred'>>;
  /**
   * Event fired when the user changes the name filter. This is fired for every inputChange event (every character
typed). This event is provided for balance with the other events, but host applications should generally not
save this value. Users might appreciate applications remembering their sorting or filtering preferences, but
probably not their search terms.
   */
  changeName: EventEmitter<VerdocsTemplatesListCustomEvent<string>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsTextInput,
  inputs: ['autocomplete', 'clearable', 'copyable', 'description', 'disabled', 'helpText', 'label', 'placeholder', 'required', 'type', 'value']
})
@Component({
  selector: 'verdocs-text-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['autocomplete', 'clearable', 'copyable', 'description', 'disabled', 'helpText', 'label', 'placeholder', 'required', 'type', 'value'],
})
export class VerdocsTextInput {
  protected el: HTMLVerdocsTextInputElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsTextInput extends Components.VerdocsTextInput {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsToggle,
  inputs: ['options', 'theme']
})
@Component({
  selector: 'verdocs-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['options', 'theme'],
})
export class VerdocsToggle {
  protected el: HTMLVerdocsToggleElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsToggle extends Components.VerdocsToggle {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsToggleButton,
  inputs: ['active', 'icon', 'label', 'size']
})
@Component({
  selector: 'verdocs-toggle-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['active', 'icon', 'label', 'size'],
  outputs: ['toggle'],
})
export class VerdocsToggleButton {
  protected el: HTMLVerdocsToggleButtonElement;
  @Output() toggle = new EventEmitter<VerdocsToggleButtonCustomEvent<{active: boolean}>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsToggleButtonCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsToggleButton extends Components.VerdocsToggleButton {
  /**
   * Event fired when the button is pressed.
   */
  toggle: EventEmitter<VerdocsToggleButtonCustomEvent<{active: boolean}>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsToolbarIcon,
  inputs: ['icon', 'placement', 'text']
})
@Component({
  selector: 'verdocs-toolbar-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['icon', 'placement', 'text'],
})
export class VerdocsToolbarIcon {
  protected el: HTMLVerdocsToolbarIconElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VerdocsToolbarIcon extends Components.VerdocsToolbarIcon {}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsUploadDialog,
  inputs: ['accept', 'existingFile', 'maxSize']
})
@Component({
  selector: 'verdocs-upload-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['accept', 'existingFile', 'maxSize'],
  outputs: ['exit', 'next', 'remove'],
})
export class VerdocsUploadDialog {
  protected el: HTMLVerdocsUploadDialogElement;
  @Output() exit = new EventEmitter<VerdocsUploadDialogCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsUploadDialogCustomEvent<File[]>>();
  @Output() remove = new EventEmitter<VerdocsUploadDialogCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsUploadDialogCustomEvent } from '@verdocs/web-sdk/components';

export declare interface VerdocsUploadDialog extends Components.VerdocsUploadDialog {
  /**
   * Event fired when the step is cancelled. This is called exit to avoid conflicts with the JS-reserved "cancel" event name.
   */
  exit: EventEmitter<VerdocsUploadDialogCustomEvent<any>>;
  /**
   * Event fired when the dialog is closed. The event data will contain the file selected.
   */
  next: EventEmitter<VerdocsUploadDialogCustomEvent<File[]>>;
  /**
   * Event fired when an existing attachment is deleted. The parent component is
responsible for the actual removal.
   */
  remove: EventEmitter<VerdocsUploadDialogCustomEvent<any>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVerdocsView,
  inputs: ['brand', 'endpoint', 'envelopeId', 'headerTargetId']
})
@Component({
  selector: 'verdocs-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['brand', 'endpoint', 'envelopeId', 'headerTargetId'],
  outputs: ['sdkError', 'envelopeUpdated', 'another', 'view', 'next'],
})
export class VerdocsView {
  protected el: HTMLVerdocsViewElement;
  @Output() sdkError = new EventEmitter<VerdocsViewCustomEvent<IVerdocsViewSDKError>>();
  @Output() envelopeUpdated = new EventEmitter<VerdocsViewCustomEvent<{endpoint: IVerdocsViewVerdocsEndpoint; envelope: IVerdocsViewIEnvelope; event: string}>>();
  @Output() another = new EventEmitter<VerdocsViewCustomEvent<any>>();
  @Output() view = new EventEmitter<VerdocsViewCustomEvent<any>>();
  @Output() next = new EventEmitter<VerdocsViewCustomEvent<any>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VerdocsViewCustomEvent } from '@verdocs/web-sdk/components';
import type { SDKError as IVerdocsViewSDKError } from '@verdocs/web-sdk/components';
import type { VerdocsEndpoint as IVerdocsViewVerdocsEndpoint } from '@verdocs/web-sdk/components';
import type { IEnvelope as IVerdocsViewIEnvelope } from '@verdocs/web-sdk/components';

export declare interface VerdocsView extends Components.VerdocsView {
  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
terminate the process, and the calling application should correct the condition and re-render the component.
   */
  sdkError: EventEmitter<VerdocsViewCustomEvent<IVerdocsViewSDKError>>;
  /**
   * Event fired when the envelope is updated in any way. May be used for tasks such as cache invalidation or reporting to other systems.
   */
  envelopeUpdated: EventEmitter<VerdocsViewCustomEvent<{endpoint: IVerdocsViewVerdocsEndpoint; envelope: IVerdocsViewIEnvelope; event: string}>>;
  /**
   * Event fired when the user clicks Send Another to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  another: EventEmitter<VerdocsViewCustomEvent<any>>;
  /**
   * Event fired when the user clicks Send Another to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  view: EventEmitter<VerdocsViewCustomEvent<any>>;
  /**
   * Event fired when the user clicks Done to proceed. It is up to the host application
to redirect the user to the appropriate next workflow step.
   */
  next: EventEmitter<VerdocsViewCustomEvent<any>>;
}


