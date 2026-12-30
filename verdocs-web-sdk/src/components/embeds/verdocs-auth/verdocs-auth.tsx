import {Component, Prop, State, h, Event, EventEmitter, Element, Watch} from '@stencil/core';
import {TSession, VerdocsEndpoint, createProfile, authenticate, resendVerification, resetPassword} from '@verdocs/js-sdk';
import {isMFARequired, getSocialProviders, getSocialLoginUrl, createCodeVerifier, createCodeChallenge} from '@verdocs/js-sdk';
import {verifyEmail, IAuthenticateResponse, getMyUser, IProfile, convertToE164, ISocialProviders, TSocialLoginProvider} from '@verdocs/js-sdk';
import {GoogleIcon, MicrosoftIcon} from '../../../utils/Icons';
import {VerdocsToast} from '../../../utils/Toast';
import {SDKError} from '../../../utils/errors';

export interface IAuthStatus {
  authenticated: boolean;
  session: TSession;
  profile: IProfile | null;
}

const MFA_CODE_ERROR = 'Invalid code. Please try again.';
const SOCIAL_START_ERROR = 'Unable to start sign-in sequence. Please try again.';
const SOCIAL_LOGIN_KEY = 'vdocs-social-login';

interface ISocialLoginAttempt {
  verifier: string;
  state: string;
  provider: TSocialLoginProvider;
}

const SOCIAL_ERROR_MESSAGES: Record<string, string> = {
  email_unverified: 'That account does not have a verified email address.',
  corporate_email_required: 'Please use your corporate email address to create an account.',
  account_locked: 'That account is locked. Please contact support@verdocs.com.',
  provider_error: 'That provider could not sign you in. Please try again.',
  access_denied: 'Sign-in was canceled.',
};

const socialErrorMessage = (code: string) => SOCIAL_ERROR_MESSAGES[code] || 'Unable to sign in. Please try again.';

const readSocialLoginAttempt = (): ISocialLoginAttempt | null => {
  try {
    const stored = window.sessionStorage.getItem(SOCIAL_LOGIN_KEY);
    return stored ? (JSON.parse(stored) as ISocialLoginAttempt) : null;
  } catch {
    return null;
  }
};

const clearSocialLoginAttempt = () => {
  try {
    window.sessionStorage.removeItem(SOCIAL_LOGIN_KEY);
  } catch {
    // Third-party embeds may block sessionStorage. It's OK.
  }
};

const SOCIAL_RETURN_PARAMS = ['login_code', 'state', 'error'];

// Prevent replays on a reload.
const cleanSocialLoginParams = () => {
  const url = new URL(window.location.href);
  SOCIAL_RETURN_PARAMS.forEach(name => url.searchParams.delete(name));
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
};

const currentReturnUri = () => {
  const url = new URL(window.location.href);
  SOCIAL_RETURN_PARAMS.forEach(name => url.searchParams.delete(name));
  return url.toString();
};

const formatRecoveryCode = (value: string) => {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 8);
  return cleaned.length > 4 ? `${cleaned.slice(0, 4)}-${cleaned.slice(4)}` : cleaned;
};

/**
 * Display an authentication dialog that allows the user to login or sign up. If the user is
 * already authenticated with a valid session, this component will hide itself and fire the
 * success callback immediately. It is up to the host application to render the next appropriate
 * view for the application.
 *
 * To simplify UI development, a visibility flag can force this component to never display. This
 * allows you to subscribe to notifications from client apps without calling the lower-level JS SDK.
 *
 * This embed is responsive and mobile-friendly, but the calling application should provide at
 * least a 300px wide container to allow sufficient space for the required forms.
 *
 * ```ts
 * <verdocs-auth
 *   onAuthenticated={({ detail }) => console.log('Authentication state:', detail) }
 *   onSdkError={({ detail }) => { console.log('SDK error', detail) }
 *   />
 * ```
 */
@Component({
  tag: 'verdocs-auth',
  styleUrl: 'verdocs-auth.scss',
  shadow: false,
})
export class VerdocsAuth {
  @Element() el: HTMLElement;

  /**
   * The endpoint to use to communicate with Verdocs. If not set, the default endpoint will be used.
   */
  @Prop() endpoint: VerdocsEndpoint = VerdocsEndpoint.getDefault();

  /**
   * Normally, if the user has a valid session, this embed will be invisible, otherwise it will display
   * login / signup forms. If this is set to false, this embed will be invisible in both cases. Apps may
   * use this to verify if a user has a valid session without needing a separate call to Verdocs JS SDK.
   */
  @Prop() visible: boolean = true;

  /**
   * By default, a Verdocs logo will be displayed above the login/signup forms. This may be used to
   * override its source. (Alternatively, you may simply hide it via CSS overrides.) Logos should be
   * in SVG format for best results.
   */
  @Prop() logo: string = 'https://app.verdocs.com/assets/blue-logo.svg';

  /**
   * The display mode to start in.
   */
  @Prop({mutable: true}) displayMode: 'login' | 'forgot' | 'reset' | 'signup' | 'verify' | 'mfa' = 'login';

  /**
   * Social auth is disabled by default because these are redirect flows that require allowable redirect_uri
   * destinations be pre-registered. These will only work on Verdocs sites/apps, so third-party developers
   * should not turn this on unless instructed to by Verdocs Support.
   */
  @Prop() showSocialLogins: boolean = false;

  /**
   * Event fired when session authentication process has completed. Check the event
   * contents for completion status. This event will always be called at least once,
   * when the component is first rendered.
   */
  @Event({composed: true}) authenticated: EventEmitter<IAuthStatus>;

  /**
   * Event fired if an error occurs. The event details will contain information about the error. Most errors will
   * terminate the process, and the calling application should correct the condition and re-render the component.
   */
  @Event({composed: true}) sdkError: EventEmitter<SDKError>;

  @State() org_name: string = '';
  @State() first_name: string = '';
  @State() last_name: string = '';
  @State() email: string = '';
  @State() phone: string = '';
  @State() verificationCode: string = '';
  @State() newPassword: string = '';
  @State() password: string = '';
  @State() confirmpass: string = '';
  @State() submitting: boolean = false;
  @State() resendDisabled = false;
  @State() session: TSession = null;
  @State() profile: IProfile | null = null;
  @State() providers: ISocialProviders = {google: false, microsoft: false};
  @State() mfaToken: string = '';
  @State() mfaCode: string = '';
  @State() recoveryCode: string = '';
  @State() useRecoveryCode: boolean = false;
  @State() mfaError: string = '';

  resendDisabledTimer = null;
  mfaFocusPending = false;

  // We can't instantly log in on the default endpoint because other listeners might see
  // its events and incorrectly trigger before we're done. So we manage our own temp
  // endpoint and pass the final tokens to the default once we're ready.
  tempAuthEndpoint = new VerdocsEndpoint({
    baseURL: VerdocsEndpoint.getDefault().getBaseURL(),
    persist: false,
  });

  componentWillLoad() {
    this.endpoint.loadSession();
    this.applyHashDisplayMode();

    // We need to listen to the hashchange to know when we're being sent to #forgot
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', this.handleHashChange);
    }

    VerdocsEndpoint.getDefault().onSessionChanged((_endpoint, session, profile) => {
      this.session = session;
      this.profile = profile;
      if (session) {
        this.authenticated?.emit({authenticated: true, session, profile});
      } else {
        this.authenticated?.emit({authenticated: false, session, profile});
      }
    });

    this.loadProviders();
    this.handleSocialLoginReturn();
  }

  @Watch('showSocialLogins')
  onShowSocialLoginsChanged() {
    this.loadProviders();
  }

  loadProviders() {
    if (!this.showSocialLogins) {
      return;
    }

    getSocialProviders(this.endpoint)
      .then(providers => {
        this.providers = providers;
      })
      .catch(e => console.log('[AUTH] Unable to load providers', e));
  }

  componentDidRender() {
    if (this.displayMode !== 'mfa') {
      return;
    }

    const input = this.el.querySelector('.mfa-input input') as HTMLInputElement | null;
    if (!input) {
      return;
    }

    if (!this.useRecoveryCode) {
      input.setAttribute('inputmode', 'numeric');
    } else {
      input.removeAttribute('inputmode');
    }

    if (this.mfaFocusPending) {
      this.mfaFocusPending = false;
      input.focus();
    }
  }

  disconnectedCallback() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('hashchange', this.handleHashChange);
    }
  }

  handleHashChange = () => {
    this.applyHashDisplayMode();
  };

  applyHashDisplayMode() {
    if (typeof window === 'undefined') {
      return;
    }

    const hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (hash === 'forgot') {
      this.displayMode = 'forgot';
    }
  }

  isPasswordComplex(password: string) {
    const isUppercase = (ch: string) => /[A-Z]/.test(ch);
    const isLowercase = (ch: string) => /[a-z]/.test(ch);
    const isSpecialChar = (ch: string) => /[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/.test(ch);
    let countOfUpperCase = 0,
      countOfLowerCase = 0,
      countOfSpecialChar = 0;
    for (let i = 0; i < password.length; i++) {
      let ch = password.charAt(i);
      if (isUppercase(ch)) countOfUpperCase++;
      else if (isLowercase(ch)) countOfLowerCase++;
      else if (isSpecialChar(ch)) countOfSpecialChar++;
    }
    return password.length >= 8 && countOfLowerCase > 0 && countOfUpperCase > 0 && countOfSpecialChar > 0;
  }

  handleSignup() {
    if (!this.isPasswordComplex(this.password)) {
      VerdocsToast('Password must be at least 8 characters long and contain at least one uppercase, one lowercase, and one special character.', {style: 'error'});
      return;
    }

    if (this.password !== this.confirmpass) {
      VerdocsToast('Passwords do not match.', {style: 'error'});
      return;
    }

    this.submitting = true;
    this.tempAuthEndpoint.clearSession();
    const formattedPhone = convertToE164(this.phone);
    const localeData = Intl.DateTimeFormat().resolvedOptions();

    createProfile(this.tempAuthEndpoint, {
      email: this.email,
      password: this.password,
      first_name: this.first_name,
      last_name: this.last_name,
      org_name: this.org_name,
      phone: formattedPhone,
      timezone: localeData.timeZone,
      locale: localeData.locale,
    })
      .then(r => {
        console.log('[AUTH] Profile creation result', r);
        this.tempAuthEndpoint.setToken(r.access_token);
        // We can't clearForms because we need email to stick around
        this.password = '';
        this.phone = '';
        this.first_name = '';
        this.last_name = '';
        this.org_name = '';
        this.displayMode = 'verify';
        this.submitting = false;
      })
      .catch(e => {
        console.log('[AUTH] Signup error', e.response);
        this.submitting = false;
        this.authenticated?.emit({authenticated: false, profile: null, session: null});
        this.sdkError?.emit(new SDKError(e.message, e.response?.status, e.response?.data));

        VerdocsToast('Signup failed: ' + e.response?.data?.error || 'Unknown Error', {style: 'error'});
      });
  }

  async handleVerification() {
    if (this.submitting) {
      return;
    }

    this.submitting = true;

    try {
      const verificationResult = await verifyEmail(this.tempAuthEndpoint, {email: this.email, token: this.verificationCode});
      VerdocsToast('Thank you for verifying your email address.', {style: 'success'});
      this.completeLogin(verificationResult);
    } catch (e) {
      this.submitting = false;
      console.log('Verification error', e);
      VerdocsToast('Verification error, please check the code and try again.');
    }
  }

  completeLogin(result: IAuthenticateResponse) {
    this.clearForms();
    this.displayMode = 'login';
    this.tempAuthEndpoint.clearSession();
    this.endpoint.setToken(result.access_token);
  }

  async finishLogin(authResult: IAuthenticateResponse) {
    console.log('[AUTH] Authenticated, checking email verification');
    this.tempAuthEndpoint.setToken(authResult.access_token);

    const user = await getMyUser(this.tempAuthEndpoint);
    this.submitting = false;

    if (!user.email_verified) {
      console.log('[AUTH] Logged in, pending email address verification');
      this.displayMode = 'verify';
    } else {
      console.log('[AUTH] Email address is verified, completing login');
      this.completeLogin(authResult);
    }
  }

  async loginAndCheckVerification() {
    if (this.submitting) {
      return;
    }

    this.submitting = true;
    this.tempAuthEndpoint.clearSession();

    try {
      const authResult = await authenticate(this.tempAuthEndpoint, {username: this.email.trim(), password: this.password, grant_type: 'password'});
      await this.finishLogin(authResult);
    } catch (e) {
      if (isMFARequired(e)) {
        this.startMFA(e.response.data.mfa_token);
        return;
      }

      this.submitting = false;
      console.log('[AUTH] Auth failure', e.response?.data || e);
      VerdocsToast('Login failed. Please check your credentials and try again.', {style: 'error'});
    }
  }

  startMFA(token: string) {
    this.mfaToken = token;
    this.mfaCode = '';
    this.recoveryCode = '';
    this.useRecoveryCode = false;
    this.mfaError = '';
    this.submitting = false;
    this.mfaFocusPending = true;
    this.displayMode = 'mfa';
  }

  returnToLogin() {
    this.mfaToken = '';
    this.mfaCode = '';
    this.recoveryCode = '';
    this.useRecoveryCode = false;
    this.mfaError = '';
    this.password = '';
    this.submitting = false;
    this.displayMode = 'login';
  }

  handleMFAFailure(e: any) {
    this.submitting = false;
    this.mfaCode = '';
    this.recoveryCode = '';

    // Failed attempts require a fresh token
    if (isMFARequired(e)) {
      this.mfaToken = e.response.data.mfa_token;
      this.mfaError = MFA_CODE_ERROR;
      return;
    }

    // A 401 could be an expired challenge or a failed-login-acount-lock
    if (e?.response?.status === 401) {
      const serverMessage = typeof e.response?.data?.error === 'string' ? e.response.data.error : '';
      const locked = /locked/i.test(serverMessage);
      this.returnToLogin();
      VerdocsToast(locked ? serverMessage : 'Your sign-in timed out. Please re-enter your password.', {style: 'error'});
      return;
    }

    this.mfaError = MFA_CODE_ERROR;
  }

  async submitMFA(code: string, isRecoveryCode: boolean) {
    if (this.submitting || !code) {
      return;
    }

    this.submitting = true;
    this.mfaError = '';
    this.tempAuthEndpoint.clearSession();

    try {
      const authResult = await authenticate(
        this.tempAuthEndpoint,
        isRecoveryCode
          ? {grant_type: 'urn:verdocs:params:oauth:grant-type:mfa-recovery-code', mfa_token: this.mfaToken, recovery_code: code}
          : {grant_type: 'urn:verdocs:params:oauth:grant-type:mfa-otp', mfa_token: this.mfaToken, otp: code},
      );
      await this.finishLogin(authResult);
    } catch (e) {
      this.handleMFAFailure(e);
    }
  }

  handleVerifyMFA() {
    this.submitMFA(this.useRecoveryCode ? this.recoveryCode : this.mfaCode, this.useRecoveryCode).catch(() => undefined);
  }

  handleMFACodeInput(target: HTMLInputElement) {
    const digits = (target.value || '').replace(/\D/g, '').slice(0, 6);
    if (target.value !== digits) {
      target.value = digits;
    }
    this.mfaCode = digits;

    // Auto-submit once 6 digits are entered
    if (digits.length === 6) {
      this.submitMFA(digits, false).catch(() => undefined);
    }
  }

  handleRecoveryCodeInput(target: HTMLInputElement) {
    const formatted = formatRecoveryCode(target.value || '');
    if (target.value !== formatted) {
      target.value = formatted;
    }
    this.recoveryCode = formatted;
  }

  toggleRecoveryCode() {
    this.useRecoveryCode = !this.useRecoveryCode;
    this.mfaCode = '';
    this.recoveryCode = '';
    this.mfaError = '';
    this.mfaFocusPending = true;
  }

  handleSocialLogin(provider: TSocialLoginProvider) {
    try {
      const verifier = createCodeVerifier();
      const state = createCodeVerifier();

      createCodeChallenge(verifier)
        .then(codeChallenge => {
          const attempt: ISocialLoginAttempt = {verifier, state, provider};
          window.sessionStorage.setItem(SOCIAL_LOGIN_KEY, JSON.stringify(attempt));
          window.location.assign(getSocialLoginUrl(this.endpoint, provider, {returnUri: currentReturnUri(), codeChallenge, state}));
        })
        .catch(() => VerdocsToast(SOCIAL_START_ERROR, {style: 'error'}));
    } catch {
      VerdocsToast(SOCIAL_START_ERROR, {style: 'error'});
    }
  }

  handleSocialLoginReturn() {
    if (typeof window === 'undefined') {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const loginCode = params.get('login_code');
    const state = params.get('state');
    const error = params.get('error');

    if (!loginCode && !error) {
      return;
    }

    const attempt = readSocialLoginAttempt();

    // `error` doesn't give us the whole picture
    if (!loginCode && !attempt) {
      return;
    }

    clearSocialLoginAttempt();
    cleanSocialLoginParams();

    if (error) {
      VerdocsToast(socialErrorMessage(error), {style: 'error'});
      return;
    }

    if (!attempt || attempt.state !== state) {
      VerdocsToast('Sign-in could not be verified. Try again.', {style: 'error'});
      return;
    }

    this.exchangeLoginCode(loginCode, attempt.verifier);
  }

  exchangeLoginCode(loginCode: string, codeVerifier: string) {
    this.submitting = true;
    this.tempAuthEndpoint.clearSession();

    authenticate(this.tempAuthEndpoint, {grant_type: 'urn:verdocs:params:oauth:grant-type:login-code', login_code: loginCode, code_verifier: codeVerifier})
      .then(authResult => this.finishLogin(authResult))
      .catch(e => {
        if (isMFARequired(e)) {
          this.startMFA(e.response.data.mfa_token);
          return;
        }

        this.submitting = false;
        console.log('[AUTH] Social login failure', e.response?.data || e);
        VerdocsToast('Sign-in failed. Please try again.', {style: 'error'});
      });
  }

  clearForms() {
    this.submitting = false;
    this.resendDisabled = false;
    this.mfaToken = '';
    this.mfaCode = '';
    this.recoveryCode = '';
    this.useRecoveryCode = false;
    this.mfaError = '';
    this.email = '';
    this.phone = '';
    this.password = '';
    this.newPassword = '';
    this.confirmpass = '';
    this.verificationCode = '';
    this.first_name = '';
    this.last_name = '';
    this.org_name = '';
  }

  handleLogout() {
    console.log('logging out');
    this.endpoint.clearSession();
    this.tempAuthEndpoint.clearSession();
    this.clearForms();
    this.displayMode = 'login';
  }

  handleResendVerification() {
    // Avoid the user just click-spamming this pathway. The server rate-limits this anyway so it's not a
    // security issue but it's a poor user experience to allow it.
    this.resendDisabled = true;
    this.resendDisabledTimer = setTimeout(() => {
      this.resendDisabled = false;
      this.resendDisabledTimer = null;
    }, 30000);

    resendVerification(this.tempAuthEndpoint)
      .then(r => {
        console.log('[AUTH] Verification request resent', r);
        VerdocsToast('Please check your email for a verification code.', {style: 'info'});
      })
      .catch((e: any) => {
        console.log('[AUTH] Unable to resend verification', e);
        VerdocsToast('Unable to resend code. Please try again later.', {style: 'error'});
      });
  }

  handleResendReset() {
    // Avoid the user just click-spamming this pathway. The server rate-limits this anyway so it's not a
    // security issue but it's a poor user experience to allow it.
    this.resendDisabled = true;
    this.resendDisabledTimer = setTimeout(() => {
      this.resendDisabled = false;
      this.resendDisabledTimer = null;
    }, 30000);

    resetPassword(this.tempAuthEndpoint, {email: this.email})
      .then(r => {
        console.log('[AUTH] Resend-code request resent', r);
        VerdocsToast('Please check your email again for a verification code.', {style: 'info'});
      })
      .catch((e: any) => {
        console.log('[AUTH] Unable to resend reset request', e);
        VerdocsToast('Unable to resend code. Please try again later.', {style: 'error'});
      });
  }

  async handleResetGetCode() {
    this.submitting = true;
    this.confirmpass = '';
    this.newPassword = '';

    try {
      this.submitting = false;
      const result = await resetPassword(this.endpoint, {email: this.email});
      console.log('[AUTH] Reset result', result);
      VerdocsToast('Please check your email inbox for a password reset code.', {style: 'success'});
      this.verificationCode = '';
      this.confirmpass = '';
      this.newPassword = '';
      this.displayMode = 'reset';
    } catch (e) {
      this.submitting = false;
      console.log('Reset request error', e);
      VerdocsToast('Request failed. Please check your email address and try again.');
    }
  }

  async handleResetPassword() {
    if (!this.isPasswordComplex(this.newPassword)) {
      VerdocsToast('Password must be at least 8 characters long and contain at least one uppercase, one lowercase, and one special character.', {style: 'error'});
      return;
    }

    if (this.newPassword !== this.confirmpass) {
      VerdocsToast('Passwords do not match.', {style: 'error'});
      return;
    }

    this.submitting = true;
    try {
      this.submitting = false;
      const resetResult = await resetPassword(this.endpoint, {email: this.email, code: this.verificationCode, new_password: this.newPassword});
      console.log('reset result', resetResult);
      VerdocsToast('Your password has been reset. You may now use your new password to login.', {style: 'success'});
      this.verificationCode = '';
      this.confirmpass = '';
      this.newPassword = '';
      this.password = '';
      this.displayMode = 'login';
    } catch (e) {
      this.submitting = false;
      console.log('Verification error', e);
      VerdocsToast('Verification error, please check the code and try again.');
    }
  }

  async handleReset() {
    this.submitting = true;

    try {
      const result = await resetPassword(this.endpoint, {email: this.email});
      console.log('[AUTH] Reset sent', result);
      this.submitting = false;
      this.displayMode = 'login';
      VerdocsToast('If your email address is registered, you will receive instructions on resetting your password shortly.', {style: 'info'});
    } catch (e) {
      console.log('[AUTH] Unable to reset password', e);
      this.submitting = false;
      VerdocsToast('Unable to reset password. Please check your email address and try again.', {style: 'error'});
    }
  }

  renderProviderButtons() {
    if (!this.showSocialLogins || (!this.providers.google && !this.providers.microsoft)) {
      return null;
    }

    return (
      <div class="providers">
        {this.providers.google && (
          <verdocs-button
            label="Continue with Google"
            variant="outline"
            class="provider-google"
            startIcon={GoogleIcon}
            disabled={this.submitting}
            onClick={() => this.handleSocialLogin('google')}
          />
        )}
        {this.providers.microsoft && (
          <verdocs-button
            label="Continue with Microsoft"
            variant="outline"
            class="provider-microsoft"
            startIcon={MicrosoftIcon}
            disabled={this.submitting}
            onClick={() => this.handleSocialLogin('microsoft')}
          />
        )}

        <div class="divider">
          <div class="divider-line" />
          or
          <div class="divider-line" />
        </div>
      </div>
    );
  }

  render() {
    if (!this.visible) {
      return <div style={{display: 'none'}}>Authenticated</div>;
    }

    if (this.session) {
      return (
        <verdocs-button
          label="Sign Out"
          disabled={this.submitting}
          onClick={() => this.handleLogout()}
          style={{display: 'flex', justifyContent: 'center', margin: '30px auto 0'}}
        />
      );
    }

    if (this.displayMode === 'mfa') {
      const enteredCode = this.useRecoveryCode ? this.recoveryCode : this.mfaCode;
      const codeComplete = this.useRecoveryCode ? this.recoveryCode.replace('-', '').length === 8 : this.mfaCode.length === 6;

      return (
        <div class="form">
          <a href="https://verdocs.com/en/">
            <img src={this.logo} alt="Verdocs Logo" class="logo" />
          </a>

          <h3>Two-factor authentication</h3>

          <p>
            {this.useRecoveryCode
              ? 'Enter one of the backup codes you saved when you turned on multi-factor authentication.'
              : 'Enter the six-digit code from your authenticator app.'}
          </p>

          <form
            onSubmit={(e: Event) => {
              e.preventDefault();
              this.handleVerifyMFA();
            }}
          >
            {this.useRecoveryCode ? (
              <verdocs-text-input
                class="mfa-input"
                label="Backup code"
                placeholder="xxxx-xxxx"
                autocomplete="one-time-code"
                value={this.recoveryCode}
                onInput={(e: any) => this.handleRecoveryCodeInput(e.target)}
                disabled={this.submitting}
              />
            ) : (
              <verdocs-text-input
                class="mfa-input"
                label="Authentication code"
                autocomplete="one-time-code"
                value={this.mfaCode}
                onInput={(e: any) => this.handleMFACodeInput(e.target)}
                disabled={this.submitting}
              />
            )}

            {this.mfaError && (
              <div role="alert" class="mfa-error">
                {this.mfaError}
              </div>
            )}

            <div class="buttons">
              <verdocs-button label="Cancel" variant="outline" disabled={this.submitting} onClick={() => this.returnToLogin()} />
              <verdocs-button label="Verify" disabled={this.submitting || !codeComplete || !enteredCode} onClick={() => this.handleVerifyMFA()} />
            </div>

            <div class="buttons">
              <verdocs-button
                variant="text"
                size="small"
                label={this.useRecoveryCode ? 'Use your authenticator app instead' : 'Use a backup code instead'}
                disabled={this.submitting}
                onClick={() => this.toggleRecoveryCode()}
              />
            </div>
          </form>
        </div>
      );
    }

    if (this.displayMode === 'signup') {
      const invalid = this.submitting || !this.first_name || !this.last_name || !this.email || !this.password || !this.confirmpass || !this.org_name;

      return (
        <div class="form">
          <a href="https://verdocs.com/en/">
            <img src={this.logo} alt="Verdocs Logo" class="logo" />
          </a>

          <h3>Sign up for a free account</h3>
          <div class="already-have">
            Already have an account?
            <verdocs-button label="Log In" variant="text" onClick={() => (this.displayMode = 'login')} disabled={this.submitting} />
          </div>

          {this.renderProviderButtons()}

          <form
            onSubmit={(e: Event) => {
              e.preventDefault();
              this.handleSignup();
            }}
          >
            <div style={{display: 'flex', flexDirection: 'row', columnGap: '20px'}}>
              <verdocs-text-input
                label="First Name"
                autocomplete="first"
                required={true}
                value={this.first_name}
                onInput={(e: any) => (this.first_name = e.target.value)}
                disabled={this.submitting}
              />
              <verdocs-text-input
                label="Last Name"
                autocomplete="last"
                required={true}
                value={this.last_name}
                onInput={(e: any) => (this.last_name = e.target.value)}
                disabled={this.submitting}
              />
            </div>
            <verdocs-text-input
              label="Email Address"
              autocomplete="email"
              required={true}
              value={this.email}
              onInput={(e: any) => (this.email = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Password"
              type="password"
              required={true}
              autocomplete="new-password"
              value={this.password}
              onInput={(e: any) => (this.password = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Confirm Password"
              type="password"
              required={true}
              autocomplete="off"
              value={this.confirmpass}
              onInput={(e: any) => (this.confirmpass = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Phone Number"
              type="tel"
              required={true}
              autocomplete="phone"
              value={this.phone}
              onInput={(e: any) => (this.phone = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Organization Name"
              autocomplete="org"
              required={true}
              value={this.org_name}
              onInput={(e: any) => (this.org_name = e.target.value)}
              disabled={this.submitting}
              style={{flex: '1'}}
            />

            <div class="service-agreement">
              By clicking the Create Account button, you agree to the{' '}
              <a href="https://verdocs.com/eula" target="_blank">
                End User License Agreement
              </a>
              . Learn about how we use and protect your data and how you can opt-out in our{' '}
              <a href="https://verdocs.com/privacy-policy" target="_blank">
                Privacy Policy
              </a>
              .
            </div>

            <div style={{marginTop: '30px'}} />

            <verdocs-button
              label="Next"
              disabled={invalid}
              onClick={invalid ? () => {} : () => this.handleSignup()}
              style={{display: 'flex', justifyContent: 'center', margin: '30px auto 0'}}
            />
          </form>
        </div>
      );
    }

    if (this.displayMode === 'verify') {
      return (
        <div class="form">
          <form
            onSubmit={(e: Event) => {
              e.preventDefault();
              this.handleVerification();
            }}
          >
            <p>Please check your e-mail inbox for a verification code and enter it below.</p>

            <verdocs-text-input
              label="Verification Code"
              required={true}
              value={this.verificationCode}
              onInput={(e: any) => (this.verificationCode = e.target.value)}
              disabled={this.submitting}
            />

            <div class="buttons">
              <verdocs-button label="Sign Out" variant="outline" disabled={this.submitting} onClick={() => this.handleLogout()} />
              <verdocs-button label="Verify" disabled={this.submitting || !this.verificationCode || this.verificationCode.length !== 6} onClick={() => this.handleVerification()} />
            </div>
            <div class="buttons">
              <verdocs-button variant="text" label="Resend Code" disabled={this.resendDisabled || this.submitting} onClick={() => this.handleResendVerification()} />
            </div>
          </form>
        </div>
      );
    }

    if (this.displayMode === 'forgot') {
      return (
        <div class="form">
          <a href="https://verdocs.com/en/">
            <img src={this.logo} alt="Verdocs Logo" class="logo" />
          </a>

          <h3>Forgot your password?</h3>

          <p>
            Enter your e-mail address below. If the e-mail address is valid, a password reset code will be sent to your inbox. Please allow up to 15 minutes to arrive, and check
            your spam folder if you do not receive the message.
          </p>

          <form
            onSubmit={(e: Event) => {
              e.preventDefault();
              this.handleResetGetCode();
            }}
          >
            <verdocs-text-input
              label="Email Address"
              autocomplete="email"
              required={true}
              value={this.email}
              onInput={(e: any) => (this.email = e.target.value)}
              disabled={this.submitting}
            />

            <div style={{marginTop: '30px'}} />

            <div class="buttons">
              <verdocs-button size="small" label="Cancel" variant="outline" disabled={this.submitting} onClick={() => (this.displayMode = 'login')} />
              <verdocs-button size="small" label="Request Code" disabled={this.submitting} onClick={() => this.handleResetGetCode()} />
            </div>
          </form>
        </div>
      );
    }

    if (this.displayMode === 'reset') {
      return (
        <div class="form">
          <a href="https://verdocs.com/en/">
            <img src={this.logo} alt="Verdocs Logo" class="logo" />
          </a>

          <h3>Forgot your password?</h3>

          <p>
            Enter your e-mail address below, and reset instructions will be sent to your Inbox. Please allow up to 15 minutes to arrive. Check your spam folder if you do not
            receive the message.
          </p>

          <form
            onSubmit={(e: Event) => {
              e.preventDefault();
              this.handleResetPassword();
            }}
          >
            <verdocs-text-input
              label="Verification Code"
              required={true}
              value={this.verificationCode}
              onInput={(e: any) => (this.verificationCode = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Password"
              type="password"
              required={true}
              autocomplete="off"
              value={this.newPassword}
              onInput={(e: any) => (this.newPassword = e.target.value)}
              disabled={this.submitting}
            />
            <verdocs-text-input
              label="Confirm Password"
              type="password"
              required={true}
              autocomplete="off"
              value={this.confirmpass}
              onInput={(e: any) => (this.confirmpass = e.target.value)}
              disabled={this.submitting}
            />

            <div style={{marginTop: '30px'}} />

            <div class="buttons">
              <verdocs-button label="Cancel" variant="outline" disabled={this.submitting} onClick={() => (this.displayMode = 'login')} />
              <verdocs-button label="Reset" disabled={this.submitting} onClick={() => this.handleResetPassword()} />
            </div>

            <div class="buttons">
              <verdocs-button variant="text" label="Resend Code" disabled={this.resendDisabled || this.submitting} onClick={() => this.handleResendReset()} />
            </div>
          </form>
        </div>
      );
    }

    return (
      <div class="form">
        <a href="https://verdocs.com/en/">
          <img src={this.logo} alt="Verdocs Logo" class="logo" />
        </a>

        <h3>Log in to your account</h3>

        {this.renderProviderButtons()}

        <form
          onSubmit={(e: Event) => {
            e.preventDefault();
            this.loginAndCheckVerification();
          }}
        >
          <verdocs-text-input label="Email" autocomplete="username" value={this.email} onInput={(e: any) => (this.email = e.target.value)} disabled={this.submitting} />
          <verdocs-text-input
            label="Password"
            type="password"
            autocomplete="current-password"
            value={this.password}
            onInput={(e: any) => (this.password = e.target.value)}
            disabled={this.submitting}
          />

          <verdocs-button
            label="Forgot your password?"
            variant="text"
            size="small"
            onClick={() => (this.displayMode = 'forgot')}
            disabled={this.submitting}
            style={{display: 'flex', justifyContent: 'flex-end', margin: '-6px 0 20px'}}
          />

          <verdocs-button
            label="Login"
            disabled={this.submitting}
            onClick={() => this.loginAndCheckVerification()}
            style={{display: 'flex', justifyContent: 'center', margin: '10px auto 0'}}
          />

          <verdocs-button
            label="Sign Up"
            variant="outline"
            disabled={this.submitting}
            onClick={() => (this.displayMode = 'signup')}
            style={{display: 'flex', justifyContent: 'center', margin: '10px auto 0'}}
          />
        </form>
      </div>
    );
  }
}
