// discord_app/stores/AuthenticationStore.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import Storage6 from "../../discord_common/js/packages/storage/Storage.tsx";
import TokenManagerAll from "../../discord_common/js/shared/lib/TokenManager.tsx";
import TrackingConsentUtilsDefault from "../modules/tracking/TrackingConsentUtils.tsx";
import SentryUtilsDefault from "../utils/SentryUtils.native.tsx";
import FingerprintUtils from "../../discord_common/js/packages/fingerprint-utils/FingerprintUtils.tsx";
import AnalyticsUtilsDefault from "../utils/AnalyticsUtils.tsx";
import Server from "../flow/Server.tsx";
import APIErrorDefault from "../errors/APIError.tsx";
import getAuthenticationErrorsFromAPIError from "../modules/auth/getAuthenticationErrorsFromAPIError.tsx";
import AuthenticationUtils from "../utils/AuthenticationUtils.tsx";
import isStaffFromRawUserDefault from "../modules/user/isStaffFromRawUser.tsx";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import BrowserHandoffStore from "BrowserHandoffStore.native.tsx";
import MobileCacheSnapshotStore from "MobileCacheSnapshotStore.tsx";
import Dispatcher from "../Dispatcher.tsx";

require = fn;
function getInstallationForTracking() {
  let tmp = null;
  if (obj.canUseInstallationId()) {
    tmp = installation;
  }
  return tmp;
}
function fetchFingerprint(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const Storage = require("Storage").Storage;
  _null = Storage.get(fingerprint);
  let flag2 = {}.migrateLegacy;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const Storage2 = tmp(tmp2[8]).Storage;
  value = Storage2.get(analytics_installation);
  if (null == value) {
    const Storage3 = tmp(tmp2[8]).Storage;
    const value2 = Storage3.get("analytics_installation");
    let tmp4 = null;
    if (null != value2) {
      tmp4 = null;
      if (value2.length > 0) {
        tmp4 = value2;
        if (flag2) {
          const Storage4 = tmp(tmp2[8]).Storage;
          const result = Storage4.set(analytics_installation, value2);
          tmp4 = value2;
        }
      }
    }
    value = tmp4;
  }
  installation = value;
  if (null != resolved) {
    return resolved;
  } else {
    if (null != _null) {
      let token = _null;
    } else {
      token = require("TokenManager").getToken();
      const obj = require("TokenManager");
    }
    if (tmpResult.isValidFingerprintRoute()) {
      if (flag) {
        if (!BrowserHandoffStore.isHandoffAvailable()) {
          _require = true;
          _fetchAndDispatch = async function _fetchAndDispatch() {
            const obj5 = {
              withGuildExperiments,
              headers,
              context: { location: withGuildExperiments(1100).getFingerprintLocation() },
            };
            await closure_0(16254).fetchExperiments(obj5);
            if (2 === tmp7) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                return { value, done: true };
              } else {
                closure_128_0 = value;
                c2 = 0;
                const body = closure_128_0.body;
                fingerprint = body.fingerprint;
                const assignments = body.assignments;
                const guild_experiments = body.guild_experiments;
                installation = body.installation;
                let tmp69 = typeof installation === "string";
                if (typeof installation === "string") {
                  tmp69 = installation.length > 0;
                }
                if (!tmp69) {
                  if (fingerprint) {
                    tmp3(572).dispatch({ type: "FINGERPRINT", fingerprint });
                    tmp3(572);
                  }
                  tmp3(572).dispatch({
                    type: "EXPERIMENTS_FETCH_SUCCESS",
                    fingerprint,
                    experiments: assignments,
                    guildExperiments: guild_experiments,
                  });
                  c35 = null;
                  tmp3(572);
                  withGuildExperiments(16255).onExperimentsLoaded();
                  let tmp38 = null != closure_129_2;
                  if (tmp38) {
                    tmp38 = typeof installation === "string";
                  }
                  if (tmp38) {
                    tmp38 = installation !== closure_129_2;
                  }
                  if (tmp38) {
                    tmp38 = installation === getInstallationForTracking();
                  }
                  if (tmp38) {
                    dependencyMap = 3;
                    c4 = 1;
                    return { value: refreshInstallationExperiments(), done: false };
                  }
                  withGuildExperiments(16255);
                } else {
                  let obj17 = { type: "INSTALLATION_ID", installation };
                  if (null != closure_129_2) {
                    let obj20 = { previousInstallation: closure_129_2 };
                  } else {
                    obj20 = {};
                  }
                  const merged = Object.assign(obj20);
                  obj17 = tmp3(572).dispatch(obj17);
                  tmp3(572);
                }
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            }
            await "IconComponent";
            tmp3(572).dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
            const obj7 = { location: withGuildExperiments(1100).getFingerprintLocation() };
          };
          const obj2 = {};
          const superPropertiesBase64 = obj2(tmp2[11]).getSuperPropertiesBase64();
          if (null != superPropertiesBase64) {
            obj2["X-Super-Properties"] = superPropertiesBase64;
          }
          if (null != _null) {
            obj2["X-Fingerprint"] = _null;
          }
          const obj4 = obj2(tmp2[11]);
          let tmp13 = null;
          if (tmp9Result.canUseInstallationId()) {
            tmp13 = installation;
          }
          importAll = tmp13;
          if (null != tmp13) {
            obj2["X-Installation-ID"] = tmp13;
          }
          resolved = (function fetchAndDispatch() {
            const self = this;
            const apply = closure_3.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })();
          tmp9Result = obj2(tmp2[9]);
        }
        return resolved;
      }
    }
    resolved = Promise.resolve();
    tmpResult = tmp(tmp2[10]);
  }
}
let closure_43 = async function _fetchInitialInstallationExperiments() {
  c4 = 0;
  c5 = 0;
  c3 = 0;
  return (async (arg0) => {
    closure_2 = tmp3;
    await value;
    if (1 === tmp7) {
      c3 = 0;
      closure_130_0(closure_130_3[16])(closure_130_3[15], closure_130_3.paths);
      c4 = 2;
      c5 = 1;
    } else if (2 === tmp7) {
      if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        return { value, done: true };
      } else {
        closure_129_0 = value.fetchInstallationExperiments;
        c4 = 4;
        c5 = 1;
        return { value: closure_129_0(null), done: false };
      }
    } else if (3 === tmp7) {
      if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 === 2) {
      c5 = 3;
      return { value, done: true };
    } else {
      c5 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    }
    return value;
  })();
};
function refreshInstallationExperiments() {
  const self = this;
  const apply = closure_45.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_45 = async function _refreshInstallationExperiments() {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c2 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_0 = tmp2;
          closure_128_0 = undefined;
          c1 = 1;
          c2 = 1;
          const obj4 = { value: require("asyncRequireImpl")(paths[15], paths.paths), done: false };
          return obj4;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_128_0 = value.fetchInstallationExperiments;
          c1 = 2;
          c2 = 1;
          const obj6 = { value: closure_128_0(null, { refresh: true }), done: false };
          return obj6;
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp11) {
      c2 = tmp;
      throw tmp11;
    }
  }
};
function handleInstallationId(arg0) {
  ({ installation, previousInstallation } = arg0);
  if ("" !== installation) {
    if (installation !== tmp2) {
      const canUseInstallationIdResult = TrackingConsentUtilsDefault.canUseInstallationId();
      if (null != previousInstallation) {
        if (!canUseInstallationIdResult) {
          return false;
        }
      }
      value = undefined;
      if (canUseInstallationIdResult) {
        const Storage = Storage6.Storage;
        value = Storage.get(analytics_installation);
      }
      if (null != value) {
        if ("" !== value) {
          if (value !== previousInstallation) {
            if (value !== tmp2) {
              installation = value;
              refreshInstallationExperiments();
            }
            let tmp13 = tmp17;
          }
          return tmp13;
        }
      }
      let tmp7 = tmp2;
      if (tmp2 == null) {
        let tmp12 = null;
        if (null != previousInstallation) {
          let flag2 = { migrateLegacy: false }.migrateLegacy;
          if (flag2 === undefined) {
            flag2 = true;
          }
          const Storage2 = Storage6.Storage;
          let value3 = Storage2.get(analytics_installation);
          if (null == value3) {
            const Storage3 = Storage6.Storage;
            const value4 = Storage3.get("analytics_installation");
            let tmp10 = null;
            if (null != value4) {
              tmp10 = null;
              if (value4.length > 0) {
                tmp10 = value4;
                if (flag2) {
                  const Storage4 = Storage6.Storage;
                  const result = Storage4.set(analytics_installation, value4);
                  tmp10 = value4;
                }
              }
            }
            value3 = tmp10;
          }
          tmp12 = value3;
        }
        tmp7 = tmp12;
      }
      tmp13 = tmp7 === previousInstallation;
      if (tmp13) {
        if (canUseInstallationIdResult) {
          const Storage5 = Storage6.Storage;
          const result1 = Storage5.set(analytics_installation, installation);
        }
      }
    }
  }
  return false;
}
function handleLogout(isSwitchingAccount) {
  const Storage = Storage6.Storage;
  const tmp2 = null != TokenManagerAll.getToken();
  closure_15.verbose("handleLogout called.", {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage.get(state),
  });
  const obj2 = {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage.get(state),
  };
  const Storage2 = Storage6.Storage;
  const tmp5 = null != TokenManagerAll.getToken();
  closure_15.verbose("removeAuthToken called.", {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage2.get(state),
  });
  const obj4 = {
    tokenManagerHasToken: null != TokenManagerAll.getToken(),
    storageHasToken: null != Storage2.get(state),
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
      closure_24 = c23;
      c23 = null;
      const Storage3 = Storage6.Storage;
      Storage3.remove(fingerprint);
    }
    fetchFingerprint();
    const Storage4 = Storage6.Storage;
    Storage4.remove(closure_14);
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
  c30 = "";
  c32 = null;
  c31 = false;
  c38 = false;
  closure_39 = false;
  items = [];
  if (c33) {
    items.push({ type: "totp" });
  }
  if (c34) {
    items.push({ type: "backup" });
  }
  if (c31) {
    items.push({ type: "sms" });
  }
  const tmp16Result = SentryUtilsDefault;
}
const Constants = fn(1071);
({ AnalyticEvents: closure_9, LoginStates } = Constants);
({ Platforms: closure_11, Routes: closure_12, TOKEN_KEY: map1 } = Constants);
const AgeGateConstants = fn(1096);
({ EXISTING_USER_AGE_GATE_MODAL_KEY, NEW_USER_AGE_GATE_MODAL_KEY } = AgeGateConstants);
let closure_14 = fn(1097).COLLECTIBLES_SEQUENCED_OFFER_REVEAL_STORAGE_KEY;
let closure_15 = new LoggerDefault("AuthenticationStore");
let fingerprint = "fingerprint";
const analytics_installation = "analytics_installation";
const user_id_cache = "user_id_cache";
let id = null;
let sessionId = null;
let authSessionIdHash = null;
const staticAuthSessionId = null;
let c23 = null;
let closure_24 = null;
let installation = null;
let analyticsToken = null;
let LOGGING_IN = LoginStates.NONE;
let c28 = false;
let authenticator_types = [];
let c30 = "";
let c31 = false;
let c32 = null;
let c33 = false;
let c34 = false;
let c35 = null;
let c36 = null;
let c37 = false;
let c38 = false;
let closure_39 = false;
let items = [];
let Store = initializeDefault.Store;
class AuthenticationStore extends Store {}
const prototype = AuthenticationStore.prototype;
prototype["initialize"] = function initialize() {
  const Storage = Storage6.Storage;
  id = Storage.get(user_id_cache);
  let flag = {}.migrateLegacy;
  if (flag === undefined) {
    flag = true;
  }
  const Storage2 = Storage6.Storage;
  value = Storage2.get(analytics_installation);
  if (null == value) {
    const Storage3 = Storage6.Storage;
    const value2 = Storage3.get("analytics_installation");
    let tmp4 = null;
    if (null != value2) {
      tmp4 = null;
      if (value2.length > 0) {
        tmp4 = value2;
        if (flag) {
          const Storage4 = Storage6.Storage;
          const result = Storage4.set(analytics_installation, value2);
          tmp4 = value2;
        }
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
      (function fetchInitialInstallationExperiments(arg0) {
        const self = this;
        const apply = closure_1_43.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(tmp10);
    }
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
  return c23;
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
  return c30;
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
  return !c28;
};
prototype["getSuspendedUserToken"] = function getSuspendedUserToken() {
  return c36;
};
prototype["isSuspendedUserTokenExpired"] = function isSuspendedUserTokenExpired() {
  return null != c36 && c37;
};
prototype["getIsPasswordlessActive"] = function getIsPasswordlessActive() {
  return c38;
};
prototype["attemptedPasswordLogin"] = function attemptedPasswordLogin() {
  return closure_39;
};
AuthenticationStore.displayName = "AuthenticationStore";
const authenticationStore = new AuthenticationStore(
  Dispatcher,
  {
    CONNECTION_OPEN: function handleConnectionOpen(arg0) {
      ({ user, analyticsToken, auth, apexExperiments } = arg0);
      ({ sessionId, authSessionIdHash, staticAuthSessionId, previousInstallation } = arg0);
      const Storage = Storage6.Storage;
      const tmp3 = null != TokenManagerAll.getToken();
      closure_15.verbose("handleConnectionOpen called", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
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
      installation = undefined;
      if (apexExperiments != null) {
        installation = apexExperiments.installation;
      }
      if (null != installation) {
        const obj4 = { type: "INSTALLATION_ID", installation: apexExperiments.installation, previousInstallation };
        handleInstallationId(obj4);
      }
      const Storage3 = Storage6.Storage;
      if (Storage3.get(constants.APP_FIRST_LOGIN, true)) {
        const obj5 = { platform: constants2.IOS };
        AnalyticsUtilsDefault.track(constants.APP_FIRST_LOGIN, obj5);
        const Storage4 = Storage6.Storage;
        const result1 = Storage4.set(constants.APP_FIRST_LOGIN, false);
        const tmp6Result = AnalyticsUtilsDefault;
      }
      const tmpResult = TokenManagerAll;
    },
    CONNECTION_OPEN_STATE_UPDATE: function handleGatewayInstallation(apexExperiments) {
      apexExperiments = apexExperiments.apexExperiments;
      installation = undefined;
      if (apexExperiments != null) {
        installation = apexExperiments.installation;
      }
      let tmp2 = null != installation;
      if (tmp2) {
        const obj = {
          type: "INSTALLATION_ID",
          installation: apexExperiments.installation,
          previousInstallation: apexExperiments.previousInstallation,
        };
        tmp2 = handleInstallationId(obj);
      }
      return tmp2;
    },
    OVERLAY_INITIALIZE: function handleOverlayInitialize(arg0) {
      ({ user, analyticsToken } = arg0);
      ({ sessionId, token } = arg0);
      ({ id, username, email } = user);
      SentryUtilsDefault.setUser(id, username, email, isStaffFromRawUserDefault(user));
      const id2 = user.id;
      const Storage = Storage6.Storage;
      const tmp5 = null != TokenManagerAll.getToken();
      closure_15.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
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
        storageHasToken: null != Storage.get(state),
      };
      TokenManagerAll.setToken(token, id2);
      if (null != analyticsToken) {
        TokenManagerAll.setAnalyticsToken(analyticsToken);
        const tmp4Result4 = TokenManagerAll;
      }
      closure_24 = c23;
      c23 = null;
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
      closure_15.verbose(combined, {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      });
      if (4004 === code) {
        if (c28) {
          c28 = true;
          handleLogout();
          Dispatcher.wait(() => {
            require("router_utils").transitionTo(constants.REGISTER);
          });
        } else {
          const obj4 = { user_id: null };
          const Storage2 = Storage6.Storage;
          obj4.user_id = Storage2.get(user_id_cache);
          AnalyticsUtilsDefault.track(constants.APP_USER_DEAUTHENTICATED, obj4);
          handleLogout();
          const _setImmediate = setImmediate;
          setImmediate(() => require("router_utils").transitionTo(constants.DEFAULT_LOGGED_OUT));
        }
      }
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      };
    },
    AUTH_SESSION_CHANGE: function handleAuthSessionChange(authSessionIdHash) {
      authSessionIdHash = authSessionIdHash.authSessionIdHash;
    },
    LOGIN: function handleLogin(arg0) {
      LOGGING_IN = LoginStates.LOGGING_IN;
      let tmp2 = closure_39;
      if (!closure_39) {
        tmp2 = true === tmp;
      }
      closure_39 = tmp2;
    },
    LOGIN_SUCCESS: function handleLoginSuccess(token) {
      LOGGING_IN = LoginStates.NONE;
      const Storage = Storage6.Storage;
      const tmp = null != TokenManagerAll.getToken();
      closure_15.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      };
      TokenManagerAll.removeAnalyticsToken();
      TokenManagerAll.setToken(token.token, undefined);
      closure_24 = c23;
      c23 = null;
      const Storage2 = Storage6.Storage;
      Storage2.remove(fingerprint);
      c30 = "";
      c31 = false;
      c32 = null;
      c5 = null;
      items = [];
      if (c33) {
        items.push({ type: "totp" });
      }
      if (c34) {
        items.push({ type: "backup" });
      }
      if (c31) {
        items.push({ type: "sms" });
      }
      c38 = false;
      c36 = null;
    },
    LOGIN_FAILURE: function handleLoginFailure(error) {
      c30 = "";
      c31 = false;
      c32 = null;
      c5 = null;
      items = [];
      if (c33) {
        items.push({ type: "totp" });
      }
      if (c34) {
        items.push({ type: "backup" });
      }
      if (c31) {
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
        c30 = ticket;
        c31 = tmp;
        if (webauthn == null) {
          webauthn = null;
        }
        challenge = webauthn;
        c34 = tmp2;
        c33 = tmp3;
        c5 = tmp4;
        items = [];
        if (null != webauthn) {
          const obj = { type: "webauthn", challenge };
          items.push(obj);
        }
        if (c33) {
          items.push({ type: "totp" });
        }
        if (c34) {
          items.push({ type: "backup" });
        }
        if (c31) {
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
      c30 = "";
      c31 = false;
      c32 = null;
      c5 = null;
      c4 = null;
      if (!isMultiAccount.isMultiAccount) {
        items = [];
        if (c33) {
          items.push({ type: "totp" });
        }
        if (c34) {
          items.push({ type: "backup" });
        }
        if (c31) {
          items.push({ type: "sms" });
        }
        const Storage = Storage6.Storage;
        const obj2 = {
          tokenManagerHasToken: null != TokenManagerAll.getToken(),
          storageHasToken: null != Storage.get(state),
        };
        closure_15.verbose("removeAuthToken called.", obj2);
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
      c38 = false;
      suspendedUserToken = suspendedUserToken.suspendedUserToken;
      c37 = false;
      setImmediate(() => require("router_utils").transitionTo(constants.ACCOUNT_STANDING));
    },
    LOGOUT: handleLogout,
    FINGERPRINT: function handleFingerprint(fingerprint) {
      fingerprint = fingerprint.fingerprint;
      if (null == c23) {
        if (null != fingerprint) {
          let extractIdResult = null;
          if (null != closure_24) {
            extractIdResult = FingerprintUtils.extractId(closure_24);
          }
          const obj2 = { old_fingerprint: extractIdResult, new_fingerprint: null };
          const obj5 = AnalyticsUtilsDefault;
          obj2.new_fingerprint = FingerprintUtils.extractId(fingerprint);
          obj5.track(constants.USER_FINGERPRINT_CHANGED, obj2);
          c23 = fingerprint;
          closure_24 = fingerprint;
          const Storage = Storage6.Storage;
          const result = Storage.set(fingerprint, c23);
        } else {
          fetchFingerprint();
        }
      } else {
        let tmp2 = null != fingerprint;
        if (tmp2) {
          tmp2 = c23 !== fingerprint;
        }
        if (tmp2) {
          const obj7 = { fingerprint: null, dropped_fingerprint: null };
          const obj = AnalyticsUtilsDefault;
          obj7.fingerprint = FingerprintUtils.extractId(c23);
          obj7.dropped_fingerprint = FingerprintUtils.extractId(fingerprint);
          obj.track(constants.EXTERNAL_FINGERPRINT_DROPPED, obj7);
        }
      }
    },
    INSTALLATION_ID: handleInstallationId,
    REGISTER_SUCCESS: function handleRegisterSuccess(token) {
      const Storage = Storage6.Storage;
      const tmp = null != TokenManagerAll.getToken();
      closure_15.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      };
      TokenManagerAll.removeAnalyticsToken();
      TokenManagerAll.setToken(token.token, undefined);
      closure_24 = c23;
      c23 = null;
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
      closure_15.verbose("handleUpdateToken called", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      });
      const obj2 = {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage.get(state),
      };
      const Storage2 = Storage6.Storage;
      const tmp6 = null != TokenManagerAll.getToken();
      closure_15.verbose("setAuthToken called.", {
        tokenManagerHasToken: null != TokenManagerAll.getToken(),
        storageHasToken: null != Storage2.get(state),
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
        storageHasToken: null != Storage2.get(state),
      };
      TokenManagerAll.setToken(userId.token, userId);
      closure_24 = c23;
      c23 = null;
      const Storage3 = Storage6.Storage;
      Storage3.remove(fingerprint);
      const tmpResult2 = TokenManagerAll;
    },
    EXPERIMENTS_FETCH(withGuildExperiments) {
      withGuildExperiments = withGuildExperiments.withGuildExperiments;
      closure_2 = undefined;
      dependencyMap = async function _fetchAndDispatch() {
        const obj5 = {
          withGuildExperiments,
          headers,
          context: { location: withGuildExperiments(1100).getFingerprintLocation() },
        };
        await closure_0(16254).fetchExperiments(obj5);
        if (2 === tmp7) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c4 = 3;
            return { value, done: true };
          } else {
            closure_128_0 = value;
            c2 = 0;
            const body = closure_128_0.body;
            fingerprint = body.fingerprint;
            const assignments = body.assignments;
            const guild_experiments = body.guild_experiments;
            installation = body.installation;
            let tmp69 = typeof installation === "string";
            if (typeof installation === "string") {
              tmp69 = installation.length > 0;
            }
            if (!tmp69) {
              if (fingerprint) {
                tmp3(572).dispatch({ type: "FINGERPRINT", fingerprint });
                tmp3(572);
              }
              tmp3(572).dispatch({
                type: "EXPERIMENTS_FETCH_SUCCESS",
                fingerprint,
                experiments: assignments,
                guildExperiments: guild_experiments,
              });
              c35 = null;
              tmp3(572);
              withGuildExperiments(16255).onExperimentsLoaded();
              let tmp38 = null != closure_129_2;
              if (tmp38) {
                tmp38 = typeof installation === "string";
              }
              if (tmp38) {
                tmp38 = installation !== closure_129_2;
              }
              if (tmp38) {
                tmp38 = installation === getInstallationForTracking();
              }
              if (tmp38) {
                dependencyMap = 3;
                c4 = 1;
                return { value: refreshInstallationExperiments(), done: false };
              }
              withGuildExperiments(16255);
            } else {
              let obj17 = { type: "INSTALLATION_ID", installation };
              if (null != closure_129_2) {
                let obj20 = { previousInstallation: closure_129_2 };
              } else {
                obj20 = {};
              }
              const merged = Object.assign(obj20);
              obj17 = tmp3(572).dispatch(obj17);
              tmp3(572);
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          return { value, done: true };
        }
        await "IconComponent";
        tmp3(572).dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
        const obj7 = { location: withGuildExperiments(1100).getFingerprintLocation() };
      };
      const obj = {};
      const superPropertiesBase64 = obj(1259).getSuperPropertiesBase64();
      if (null != superPropertiesBase64) {
        obj["X-Super-Properties"] = superPropertiesBase64;
      }
      if (null != _null) {
        obj["X-Fingerprint"] = _null;
      }
      const obj2 = obj(1259);
      let tmp5 = null;
      if (tmpResult.canUseInstallationId()) {
        tmp5 = installation;
      }
      closure_2 = tmp5;
      if (null != tmp5) {
        obj["X-Installation-ID"] = tmp5;
      }
      closure_35 = (function fetchAndDispatch() {
        const self = this;
        const apply = closure_3.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      tmpResult = obj(1099);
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
      c28 = true;
      handleLogout();
      Dispatcher.wait(() => {
        require("router_utils").transitionTo(constants.REGISTER);
      });
    },
    CLOSE_SUSPENDED_USER: function handleSuspendedUserClosed() {
      c36 = null;
      LOGGING_IN = LoginStates.NONE;
      handleLogout();
      setImmediate(() => require("router_utils").transitionTo(constants.DEFAULT_LOGGED_OUT));
    },
    SUSPENDED_USER_TOKEN_EXPIRED: function handleSuspendedUserTokenExpired() {
      if (null != c36) {
        if (!c37) {
          c37 = true;
        }
      }
      return false;
    },
    PASSWORDLESS_FAILURE: function handlePasswordlessFailure(error) {
      error = error.error;
      c30 = "";
      c31 = false;
      c32 = null;
      c38 = false;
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
      c38 = true;
      LOGGING_IN = LoginStates.LOGGING_IN;
    },
  },
  fn(572).DispatchBand.Early,
);
const size = fn(2);
let result = size.fileFinishedImporting("stores/AuthenticationStore.tsx");

export default authenticationStore;
