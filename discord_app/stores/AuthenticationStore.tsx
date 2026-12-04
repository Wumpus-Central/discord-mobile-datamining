// discord_app/stores/AuthenticationStore.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import Storage6 from "../../discord_common/js/packages/storage/Storage.tsx";
import TokenManagerAll from "../../discord_common/js/shared/lib/TokenManager.tsx";
import router_utils from "../modules/routing/router_utils.tsx";
import SentryUtilsDefault from "../utils/SentryUtils.native.tsx";
import FingerprintUtils from "../../discord_common/js/packages/fingerprint-utils/FingerprintUtils.tsx";
import AnalyticsUtilsDefault from "../utils/AnalyticsUtils.tsx";
import Server from "../flow/Server.tsx";
import APIErrorDefault from "../errors/APIError.tsx";
import getAuthenticationErrorsFromAPIError from "../modules/auth/getAuthenticationErrorsFromAPIError.tsx";
import AuthenticationUtils from "../utils/AuthenticationUtils.tsx";
import isStaffFromRawUserDefault from "../modules/user/isStaffFromRawUser.tsx";
import fetchExperiments from "../modules/experiments/fetchExperiments.tsx";
import awaitExperiments from "../modules/app_startup/awaitExperiments.tsx";
import TrackingConsentUtilsDefault from "../modules/tracking/TrackingConsentUtils.tsx";
import BrowserHandoffStore from "BrowserHandoffStore.native.tsx";
import MobileCacheSnapshotStore from "MobileCacheSnapshotStore.tsx";
import Dispatcher from "../Dispatcher.tsx";

require = fn;
function fetchFingerprint(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const Storage = Storage6.Storage;
  _null = Storage.get(fingerprint);
  const Storage2 = Storage6.Storage;
  value = Storage2.get(analytics_installation);
  if (null == value) {
    const Storage3 = Storage6.Storage;
    const value2 = Storage3.get("analytics_installation");
    let tmp4 = null;
    if (null != value2) {
      tmp4 = null;
      if (value2.length > 0) {
        const Storage4 = Storage6.Storage;
        const result = Storage4.set(analytics_installation, value2);
        tmp4 = value2;
      }
    }
    value = tmp4;
  }
  installation = value;
  if (null != closure_34) {
    return closure_34;
  } else {
    if (null != _null) {
      let token = _null;
    } else {
      token = TokenManagerAll.getToken();
    }
    if (tmpResult.isValidFingerprintRoute()) {
      if (flag) {
        if (!BrowserHandoffStore.isHandoffAvailable()) {
          const obj2 = {};
          const superPropertiesBase64 = AnalyticsUtilsDefault.getSuperPropertiesBase64();
          if (null != superPropertiesBase64) {
            obj2["X-Super-Properties"] = superPropertiesBase64;
          }
          if (null != _null) {
            obj2["X-Fingerprint"] = _null;
          }
          if (null != installation) {
            obj2["X-Installation-ID"] = installation;
          }
          const obj3 = { withGuildExperiments: true, headers: obj2, context: null };
          const obj5 = { location: null };
          const tmpResult3 = fetchExperiments;
          obj5.location = router_utils.getFingerprintLocation();
          obj3.context = obj5;
          const experiments = tmpResult3.fetchExperiments(obj3);
          let nextPromise = experiments.then(
            (body) => {
              body = body.body;
              ({ fingerprint, installation } = body);
              let tmp = null != installation;
              ({ assignments, guild_experiments } = body);
              if (tmp) {
                tmp = installation.length > 0;
              }
              if (tmp) {
                const obj2 = { type: "INSTALLATION_ID", installation };
                Dispatcher.dispatch(obj2);
              }
              if (fingerprint) {
                const obj4 = { type: "FINGERPRINT", fingerprint };
                Dispatcher.dispatch(obj4);
              }
              Dispatcher.dispatch({
                type: "EXPERIMENTS_FETCH_SUCCESS",
                fingerprint,
                experiments: assignments,
                guildExperiments: guild_experiments,
              });
              c34 = null;
              awaitExperiments.onExperimentsLoaded();
            },
            () => {
              c34 = null;
              Dispatcher.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
            },
          );
          closure_34 = nextPromise;
          const tmpResult4 = router_utils;
        }
        return nextPromise;
      }
    }
    nextPromise = Promise.resolve();
    tmpResult = router_utils;
  }
}
function handleLogout(isSwitchingAccount) {
  const Storage = Storage6.Storage;
  const tmp2 = null != TokenManagerAll.getToken();
  closure_14.verbose("handleLogout called.", {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage.get(application_id),
  });
  const obj2 = {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage.get(application_id),
  };
  const Storage2 = Storage6.Storage;
  const tmp5 = null != TokenManagerAll.getToken();
  closure_14.verbose("removeAuthToken called.", {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage2.get(application_id),
  });
  const obj4 = {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage2.get(application_id),
  };
  TokenManagerAll.removeAnalyticsToken();
  let flag;
  if (isSwitchingAccount != null) {
    flag = isSwitchingAccount.isSwitchingAccount;
  }
  if (flag == null) {
    flag = false;
  }
  if (!flag) {
    if (removeTokenResult) {
      closure_23 = c22;
      c22 = null;
      const Storage3 = Storage6.Storage;
      Storage3.remove(fingerprint);
    }
    fetchFingerprint();
    const Storage4 = Storage6.Storage;
    Storage4.remove(closure_13);
  }
  const PersistedStore = initializeDefault.PersistedStore;
  const obj7 = {
    omit: [
      "InstallationManagerStore",
      "AgeGateStore",
      "NativePermissionsStore",
      "MultiAccountStore",
      "DraftStore",
      "ChannelTabsStore",
      "OverlayStoreV2",
      "StreamerModeStore",
      "LoginRequiredActionStore",
      "LayoutStore",
      "OverlaySettingsStore",
      "ApexExperimentStore",
      "AccessibilityStore",
      "DerivedQosDataStore",
    ],
    type: null,
  };
  isSwitchingAccount = undefined;
  if (isSwitchingAccount != null) {
    isSwitchingAccount = isSwitchingAccount.isSwitchingAccount;
  }
  let str = "all";
  if (isSwitchingAccount) {
    str = "user-data-only";
  }
  obj7.type = str;
  PersistedStore.clearAll(obj7);
  const Store = initializeDefault.Store;
  const result = Store.removeAllConditionalListeners();
  MobileCacheSnapshotStore.clearAll();
  removeTokenResult = TokenManagerAll.removeToken();
  SentryUtilsDefault.clearUser();
  const Storage5 = Storage6.Storage;
  Storage5.remove(user_id_cache);
  id = null;
  sessionId = null;
  let isSwitchingAccount1;
  if (isSwitchingAccount != null) {
    isSwitchingAccount1 = isSwitchingAccount.isSwitchingAccount;
  }
  LOGGING_IN = isSwitchingAccount1 ? LoginStates.LOGGING_IN : LoginStates.NONE;
  c29 = "";
  c31 = null;
  c30 = false;
  c37 = false;
  closure_38 = false;
  items = [];
  if (c32) {
    items.push({ type: "totp" });
  }
  if (c33) {
    items.push({ type: "backup" });
  }
  if (c30) {
    items.push({ type: "sms" });
  }
  const tmp16Result = SentryUtilsDefault;
}
const Constants = fn(1071);
({ AnalyticEvents: closure_8, LoginStates } = Constants);
({ Platforms: closure_10, Routes: closure_11, TOKEN_KEY: closure_12 } = Constants);
const AgeGateConstants = fn(1096);
({ EXISTING_USER_AGE_GATE_MODAL_KEY, NEW_USER_AGE_GATE_MODAL_KEY } = AgeGateConstants);
let closure_13 = fn(1097).COLLECTIBLES_SEQUENCED_OFFER_REVEAL_STORAGE_KEY;
let closure_14 = new LoggerDefault("AuthenticationStore");
let fingerprint = "fingerprint";
const analytics_installation = "analytics_installation";
const user_id_cache = "user_id_cache";
let id = null;
let sessionId = null;
let authSessionIdHash = null;
const staticAuthSessionId = null;
let c22 = null;
let closure_23 = null;
let installation = null;
let analyticsToken = null;
let LOGGING_IN = LoginStates.NONE;
let c27 = false;
let authenticator_types = [];
let c29 = "";
let c30 = false;
let c31 = null;
let c32 = false;
let c33 = false;
let closure_34 = null;
let c35 = null;
let c36 = false;
let c37 = false;
let closure_38 = false;
let items = [];
let Store = initializeDefault.Store;
class AuthenticationStore extends Store {}
const prototype = AuthenticationStore.prototype;
prototype["initialize"] = function initialize() {
  const Storage = Storage6.Storage;
  id = Storage.get(user_id_cache);
  const Storage2 = Storage6.Storage;
  value = Storage2.get(analytics_installation);
  if (null == value) {
    const Storage3 = Storage6.Storage;
    const value2 = Storage3.get("analytics_installation");
    let tmp4 = null;
    if (null != value2) {
      tmp4 = null;
      if (value2.length > 0) {
        const Storage4 = Storage6.Storage;
        const result = Storage4.set(analytics_installation, value2);
        tmp4 = value2;
      }
    }
    value = tmp4;
  }
  installation = value;
  if (null == obj.getToken()) {
    let tmp7 = null == installation;
    if (!tmp7) {
      tmp7 = 0 === installation.length;
    }
    if (tmp7) {
      function fireApex() {
        require("asyncRequireImpl")(paths[20], paths.paths).then((fetchInstallationExperiments) =>
          fetchInstallationExperiments.fetchInstallationExperiments(null),
        );
      }
      promise.then(fireApex, fireApex);
    }
    promise = fetchFingerprint();
  }
  this.addChangeListener(() => require("ClientStateStoreStorage").setClientState(id));
  obj = TokenManagerAll;
};
prototype["getLoginStatus"] = function getLoginStatus() {
  return LOGGING_IN;
};
prototype["getId"] = function getId() {
  return id;
};
prototype["getSessionId"] = function getSessionId() {
  return sessionId;
};
prototype["getAuthSessionIdHash"] = function getAuthSessionIdHash() {
  return authSessionIdHash;
};
prototype["getStaticAuthSessionId"] = function getStaticAuthSessionId() {
  return staticAuthSessionId;
};
prototype["getToken"] = function getToken() {
  return AuthenticationUtils.getToken();
};
prototype["isAuthenticated"] = function isAuthenticated() {
  return AuthenticationUtils.isAuthenticated();
};
prototype["getFingerprint"] = function getFingerprint() {
  return c22;
};
prototype["getInstallationForTracking"] = function getInstallationForTracking() {
  let tmp = null;
  if (obj.canUseInstallationId()) {
    tmp = installation;
  }
  return tmp;
};
prototype["getAnalyticsToken"] = function getAnalyticsToken() {
  if (analyticsToken == null) {
    analyticsToken = TokenManagerAll.getAnalyticsToken();
  }
  return analyticsToken;
};
prototype["getMFATicket"] = function getMFATicket() {
  return c29;
};
prototype["getMFAMethods"] = function getMFAMethods() {
  return items;
};
prototype["getLoginInstanceId"] = function getLoginInstanceId() {
  return c5;
};
prototype["hasTOTPEnabled"] = function hasTOTPEnabled() {
  return authenticator_types.includes(Server.AuthenticatorType.TOTP);
};
prototype["getCredentials"] = function getCredentials() {
  if (null == c4) {
    const _Error = Error;
    const error = new Error("no credentials");
    throw error;
  } else {
    return c4;
  }
};
prototype["allowLogoutRedirect"] = function allowLogoutRedirect() {
  return !c27;
};
prototype["getSuspendedUserToken"] = function getSuspendedUserToken() {
  return c35;
};
prototype["isSuspendedUserTokenExpired"] = function isSuspendedUserTokenExpired() {
  return null != c35 && c36;
};
prototype["getIsPasswordlessActive"] = function getIsPasswordlessActive() {
  return c37;
};
prototype["attemptedPasswordLogin"] = function attemptedPasswordLogin() {
  return closure_38;
};
AuthenticationStore.displayName = "AuthenticationStore";
const authenticationStore = new AuthenticationStore(
  Dispatcher,
  {
    CONNECTION_OPEN: function handleConnectionOpen(arg0) {
      ({ user, analyticsToken, auth, apexExperiments } = arg0);
      ({ sessionId, authSessionIdHash, staticAuthSessionId } = arg0);
      const Storage = Storage6.Storage;
      const tmp3 = null != TokenManagerAll.getToken();
      closure_14.verbose("handleConnectionOpen called", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
      ({ id, username, email } = user);
      SentryUtilsDefault.setUser(id, username, email, isStaffFromRawUserDefault(user));
      TokenManagerAll.setAnalyticsToken(analyticsToken);
      id = user.id;
      if (undefined !== auth) {
        authenticator_types = auth.authenticator_types;
      }
      const Storage2 = Storage6.Storage;
      const result = Storage2.set(user_id_cache, user.id);
      let installation1;
      if (apexExperiments != null) {
        installation1 = apexExperiments.installation;
      }
      if (null != installation1) {
        installation = apexExperiments.installation;
        if (null == installation) {
          if (tmp6Result.canUseInstallationId()) {
            const Storage3 = Storage6.Storage;
            const result1 = Storage3.set(analytics_installation, installation);
          }
          tmp6Result = TrackingConsentUtilsDefault;
        }
      }
      const Storage4 = Storage6.Storage;
      if (Storage4.get(constants.APP_FIRST_LOGIN, true)) {
        const obj4 = { platform: constants2.IOS };
        AnalyticsUtilsDefault.track(constants.APP_FIRST_LOGIN, obj4);
        const Storage5 = Storage6.Storage;
        const result2 = Storage5.set(constants.APP_FIRST_LOGIN, false);
        const tmp6Result2 = AnalyticsUtilsDefault;
      }
      const tmpResult = TokenManagerAll;
    },
    OVERLAY_INITIALIZE: function handleOverlayInitialize(arg0) {
      ({ user, analyticsToken } = arg0);
      ({ sessionId, token } = arg0);
      ({ id, username, email } = user);
      SentryUtilsDefault.setUser(id, username, email, isStaffFromRawUserDefault(user));
      const id2 = user.id;
      const Storage = Storage6.Storage;
      const tmp5 = null != TokenManagerAll.getToken();
      closure_14.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      let tmp8 = null != id2;
      if (tmp8) {
        tmp8 = id2 === id;
      }
      if (!tmp8) {
        TokenManagerAll.removeAnalyticsToken();
        const tmp4Result = TokenManagerAll;
      }
      const obj3 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
      TokenManagerAll.setToken(token, id2);
      if (null != analyticsToken) {
        TokenManagerAll.setAnalyticsToken(analyticsToken);
        const tmp4Result4 = TokenManagerAll;
      }
      closure_23 = c22;
      c22 = null;
      const Storage2 = Storage6.Storage;
      Storage2.remove(fingerprint);
      id = user.id;
      const Storage3 = Storage6.Storage;
      const result = Storage3.set(user_id_cache, user.id);
      const tmp4Result3 = TokenManagerAll;
    },
    CONNECTION_CLOSED: function handleConnectionClosed(code) {
      code = code.code;
      const combined = "handleConnectionClosed called with code " + code + ".";
      const Storage = Storage6.Storage;
      const tmp3 = null != TokenManagerAll.getToken();
      closure_14.verbose(combined, {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      if (4004 === code) {
        if (c27) {
          c27 = true;
          handleLogout();
          Dispatcher.wait(() => {
            router_utils.transitionTo(constants.REGISTER);
          });
        } else {
          const obj4 = { user_id: null };
          const Storage2 = Storage6.Storage;
          obj4.user_id = Storage2.get(user_id_cache);
          AnalyticsUtilsDefault.track(constants.APP_USER_DEAUTHENTICATED, obj4);
          handleLogout();
          const _setImmediate = setImmediate;
          setImmediate(() => router_utils.transitionTo(constants.DEFAULT_LOGGED_OUT));
        }
      }
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
    },
    AUTH_SESSION_CHANGE: function handleAuthSessionChange(authSessionIdHash) {
      authSessionIdHash = authSessionIdHash.authSessionIdHash;
    },
    LOGIN: function handleLogin(arg0) {
      LOGGING_IN = LoginStates.LOGGING_IN;
      let tmp2 = closure_38;
      if (!closure_38) {
        tmp2 = true === tmp;
      }
      closure_38 = tmp2;
    },
    LOGIN_SUCCESS: function handleLoginSuccess(token) {
      LOGGING_IN = LoginStates.NONE;
      const Storage = Storage6.Storage;
      const tmp = null != TokenManagerAll.getToken();
      closure_14.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
      TokenManagerAll.removeAnalyticsToken();
      TokenManagerAll.setToken(token.token, undefined);
      closure_23 = c22;
      c22 = null;
      const Storage2 = Storage6.Storage;
      Storage2.remove(fingerprint);
      c29 = "";
      c30 = false;
      c31 = null;
      c5 = null;
      items = [];
      if (c32) {
        items.push({ type: "totp" });
      }
      if (c33) {
        items.push({ type: "backup" });
      }
      if (c30) {
        items.push({ type: "sms" });
      }
      c37 = false;
      c35 = null;
    },
    LOGIN_FAILURE: function handleLoginFailure(error) {
      c29 = "";
      c30 = false;
      c31 = null;
      c5 = null;
      items = [];
      if (c32) {
        items.push({ type: "totp" });
      }
      if (c33) {
        items.push({ type: "backup" });
      }
      if (c30) {
        items.push({ type: "sms" });
      }
      if (null != obj.getAuthenticationErrorsFromV6OrEarlierAPIError(error.error).date_of_birth) {
        let NONE = LoginStates.LOGIN_AGE_GATE;
      } else {
        NONE = LoginStates.NONE;
      }
      LOGGING_IN = NONE;
      obj = getAuthenticationErrorsFromAPIError;
    },
    LOGIN_MFA_STEP: function handleLoginMFAStep(arg0) {
      ({ ticket, webauthn } = arg0);
      if (null != ticket) {
        c29 = ticket;
        c30 = tmp;
        if (webauthn == null) {
          webauthn = null;
        }
        challenge = webauthn;
        c33 = tmp2;
        c32 = tmp3;
        c5 = tmp4;
        items = [];
        if (null != webauthn) {
          const obj = { type: "webauthn", challenge };
          items.push(obj);
        }
        if (c32) {
          items.push({ type: "totp" });
        }
        if (c33) {
          items.push({ type: "backup" });
        }
        if (c30) {
          items.push({ type: "sms" });
        }
      }
      LOGGING_IN = LoginStates.MFA_STEP;
    },
    LOGIN_MFA: function handleLoginMFA() {
      LOGGING_IN = LoginStates.LOGGING_IN_MFA;
    },
    LOGIN_ACCOUNT_SCHEDULED_FOR_DELETION: function handleLoginAccountPendingDeletion(credentials) {
      LOGGING_IN = LoginStates.ACCOUNT_SCHEDULED_FOR_DELETION;
      credentials = credentials.credentials;
    },
    LOGIN_ACCOUNT_DISABLED: function handleLoginAccountDisabled(credentials) {
      LOGGING_IN = LoginStates.ACCOUNT_DISABLED;
      credentials = credentials.credentials;
    },
    LOGIN_PASSWORD_RECOVERY_PHONE_VERIFICATION: function handleLoginPasswordRecoveryPhoneVerification(credentials) {
      LOGGING_IN = LoginStates.PASSWORD_RECOVERY_PHONE_VERIFICATION;
      credentials = credentials.credentials;
    },
    LOGIN_PHONE_IP_AUTHORIZATION_REQUIRED: function handleLoginPhoneIPAuthorizationRequired(credentials) {
      LOGGING_IN = LoginStates.PHONE_IP_AUTHORIZATION;
      credentials = credentials.credentials;
    },
    LOGIN_RESET: function handleLoginReset(isMultiAccount) {
      LOGGING_IN = LoginStates.NONE;
      c29 = "";
      c30 = false;
      c31 = null;
      c5 = null;
      c4 = null;
      if (!isMultiAccount.isMultiAccount) {
        items = [];
        if (c32) {
          items.push({ type: "totp" });
        }
        if (c33) {
          items.push({ type: "backup" });
        }
        if (c30) {
          items.push({ type: "sms" });
        }
        const Storage = Storage6.Storage;
        const obj2 = {
          tokenManagerHasToken: null != TokenManagerAll.getToken(),
          storageHasToken: null != Storage.get(application_id),
        };
        closure_14.verbose("removeAuthToken called.", obj2);
        const tmp9 = null != TokenManagerAll.getToken();
        TokenManagerAll.removeAnalyticsToken();
        TokenManagerAll.removeToken();
        fetchFingerprint(false);
      }
    },
    LOGIN_STATUS_RESET: function handleLoginStatusReset() {
      LOGGING_IN = LoginStates.NONE;
    },
    LOGIN_SUSPENDED_USER: function handleSuspendedUserLogin(suspendedUserToken) {
      c37 = false;
      suspendedUserToken = suspendedUserToken.suspendedUserToken;
      c36 = false;
      setImmediate(() => router_utils.transitionTo(constants.ACCOUNT_STANDING));
    },
    LOGOUT: handleLogout,
    FINGERPRINT: function handleFingerprint(fingerprint) {
      fingerprint = fingerprint.fingerprint;
      if (null == c22) {
        if (null != fingerprint) {
          let extractIdResult = null;
          if (null != closure_23) {
            extractIdResult = FingerprintUtils.extractId(closure_23);
          }
          const obj2 = { old_fingerprint: extractIdResult, new_fingerprint: null };
          const obj5 = AnalyticsUtilsDefault;
          obj2.new_fingerprint = FingerprintUtils.extractId(fingerprint);
          obj5.track(constants.USER_FINGERPRINT_CHANGED, obj2);
          c22 = fingerprint;
          closure_23 = fingerprint;
          const Storage = Storage6.Storage;
          const result = Storage.set(fingerprint, c22);
        } else {
          fetchFingerprint();
        }
      } else {
        let tmp2 = null != fingerprint;
        if (tmp2) {
          tmp2 = c22 !== fingerprint;
        }
        if (tmp2) {
          const obj7 = { fingerprint: null, dropped_fingerprint: null };
          const obj = AnalyticsUtilsDefault;
          obj7.fingerprint = FingerprintUtils.extractId(c22);
          obj7.dropped_fingerprint = FingerprintUtils.extractId(fingerprint);
          obj.track(constants.EXTERNAL_FINGERPRINT_DROPPED, obj7);
        }
      }
    },
    INSTALLATION_ID: function handleInstallationId(installation) {
      installation = installation.installation;
      if (null != installation) {
        if (installation.length > 0) {
          return false;
        }
      }
      if (obj.canUseInstallationId()) {
        const Storage = Storage6.Storage;
        const result = Storage.set(analytics_installation, installation);
      }
      obj = TrackingConsentUtilsDefault;
    },
    REGISTER_SUCCESS: function handleRegisterSuccess(token) {
      const Storage = Storage6.Storage;
      const tmp = null != TokenManagerAll.getToken();
      closure_14.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
      TokenManagerAll.removeAnalyticsToken();
      TokenManagerAll.setToken(token.token, undefined);
      closure_23 = c22;
      c22 = null;
      const Storage2 = Storage6.Storage;
      Storage2.remove(fingerprint);
    },
    FORGOT_PASSWORD_REQUEST: function handleForgotPasswordRequest() {
      LOGGING_IN = LoginStates.FORGOT_PASSWORD;
    },
    FORGOT_PASSWORD_SENT: function handleForgotPasswordSent() {
      LOGGING_IN = LoginStates.NONE;
    },
    UPDATE_TOKEN: function handleUpdateToken(userId) {
      userId = userId.userId;
      const Storage = Storage6.Storage;
      const tmp3 = null != TokenManagerAll.getToken();
      closure_14.verbose("handleUpdateToken called", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(application_id),
      };
      const Storage2 = Storage6.Storage;
      const tmp6 = null != TokenManagerAll.getToken();
      closure_14.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage2.get(application_id),
      });
      let tmp8 = null != userId;
      if (tmp8) {
        tmp8 = userId === id;
      }
      if (!tmp8) {
        TokenManagerAll.removeAnalyticsToken();
        const tmpResult = TokenManagerAll;
      }
      const obj4 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage2.get(application_id),
      };
      TokenManagerAll.setToken(userId.token, userId);
      closure_23 = c22;
      c22 = null;
      const Storage3 = Storage6.Storage;
      Storage3.remove(fingerprint);
      const tmpResult2 = TokenManagerAll;
    },
    EXPERIMENTS_FETCH(withGuildExperiments) {
      let obj = {};
      const superPropertiesBase64 = AnalyticsUtilsDefault.getSuperPropertiesBase64();
      if (null != superPropertiesBase64) {
        obj["X-Super-Properties"] = superPropertiesBase64;
      }
      if (null != _null) {
        obj["X-Fingerprint"] = _null;
      }
      if (null != installation) {
        obj["X-Installation-ID"] = installation;
      }
      let obj4 = { withGuildExperiments: withGuildExperiments.withGuildExperiments, headers: obj, context: null };
      let obj5 = { location: null };
      let obj3 = fetchExperiments;
      obj5.location = router_utils.getFingerprintLocation();
      obj4.context = obj5;
      const experiments = obj3.fetchExperiments(obj4);
      closure_34 = experiments.then(
        (body) => {
          body = body.body;
          ({ fingerprint, installation } = body);
          let tmp = null != installation;
          ({ assignments, guild_experiments } = body);
          if (tmp) {
            tmp = installation.length > 0;
          }
          if (tmp) {
            const obj2 = { type: "INSTALLATION_ID", installation };
            Dispatcher.dispatch(obj2);
          }
          if (fingerprint) {
            const obj4 = { type: "FINGERPRINT", fingerprint };
            Dispatcher.dispatch(obj4);
          }
          Dispatcher.dispatch({
            type: "EXPERIMENTS_FETCH_SUCCESS",
            fingerprint,
            experiments: assignments,
            guildExperiments: guild_experiments,
          });
          c34 = null;
          awaitExperiments.onExperimentsLoaded();
        },
        () => {
          c34 = null;
          Dispatcher.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
        },
      );
    },
    CURRENT_USER_UPDATE: function handleUserUpdate(user) {
      user = user.user;
      id = user.id;
      if (undefined !== user.authenticator_types) {
        authenticator_types = user.authenticator_types;
      }
      const Storage = Storage6.Storage;
      const result = Storage.set(user_id_cache, user.id);
    },
    AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: function handleAgeGateUnderage() {
      c27 = true;
      handleLogout();
      Dispatcher.wait(() => {
        router_utils.transitionTo(constants.REGISTER);
      });
    },
    CLOSE_SUSPENDED_USER: function handleSuspendedUserClosed() {
      c35 = null;
      LOGGING_IN = LoginStates.NONE;
      handleLogout();
      setImmediate(() => router_utils.transitionTo(constants.DEFAULT_LOGGED_OUT));
    },
    SUSPENDED_USER_TOKEN_EXPIRED: function handleSuspendedUserTokenExpired() {
      if (null != c35) {
        if (!c36) {
          c36 = true;
        }
      }
      return false;
    },
    PASSWORDLESS_FAILURE: function handlePasswordlessFailure(error) {
      error = error.error;
      c29 = "";
      c30 = false;
      c31 = null;
      c37 = false;
      c5 = null;
      if (error instanceof APIErrorDefault) {
        if (null != obj.getAuthenticationErrorsFromAPIError(error).date_of_birth) {
          let NONE = LoginStates.LOGIN_AGE_GATE;
        } else {
          NONE = LoginStates.NONE;
        }
        LOGGING_IN = NONE;
        obj = getAuthenticationErrorsFromAPIError;
      } else {
        LOGGING_IN = LoginStates.NONE;
      }
    },
    PASSWORDLESS_START: function handlePasswordlessStart() {
      c37 = true;
      LOGGING_IN = LoginStates.LOGGING_IN;
    },
  },
  fn(572).DispatchBand.Early,
);
const size = fn(2);
let result = size.fileFinishedImporting("stores/AuthenticationStore.tsx");

export default authenticationStore;
