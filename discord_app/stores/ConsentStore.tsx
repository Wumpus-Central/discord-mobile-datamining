// === Module 6076: ConsentStore ===

// Module 6076 (ConsentStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;

function handleLogout() {
  c0 = false;
  c1 = false;
  consentRequired = null;
  userId = null;
  closure_5 = closure_5 + 1;
}
let c0 = false;
let c1 = false;
let obj = {};
let consentRequired = null;
let userId = null;
let closure_5 = 0;
const Store = initializeDefault.Store;
class ConsentStore extends Store {
}
const prototype = ConsentStore.prototype;
prototype["hasConsented"] = function hasConsented(arg0) {
  let consented = null != obj[arg0];
  if (consented) {
    consented = obj[arg0].consented;
  }
  return consented;
};
Object.defineProperty(prototype, "consents", {
  get: function consents() {
    return obj;
  },
  set: undefined
});
Object.defineProperty(prototype, "sessionVersion", {
  get: function sessionVersion() {
    return closure_5;
  },
  set: undefined
});
Object.defineProperty(prototype, "fetchedConsents", {
  get: function fetchedConsents() {
    return c0;
  },
  set: undefined
});
Object.defineProperty(prototype, "receivedConsentsInConnectionOpen", {
  get: function receivedConsentsInConnectionOpen() {
    return c1;
  },
  set: undefined
});
prototype["getAuthenticationConsentRequired"] = function getAuthenticationConsentRequired() {
  return consentRequired;
};
ConsentStore.displayName = "ConsentStore";
obj = {
  CURRENT_USER_UPDATE(user) {
    const id = user.user.id;
    if (userId !== id) {
      if (null != tmp) {
        c0 = false;
        c1 = false;
        consentRequired = null;
        userId = null;
        closure_5 = closure_5 + 1;
      }
      userId = id;
    }
    return false;
  },
  CONNECTION_OPEN: function handleConnectionOpen(consents) {
    consents = consents.consents;
    const id = consents.user.id;
    if (userId !== id) {
      if (null != tmp) {
        obj = {};
        c0 = false;
        c1 = false;
        consentRequired = null;
        userId = null;
        closure_5 = closure_5 + 1;
      }
      userId = id;
    }
    if (null != consents) {
      obj = {};
      const merged = Object.assign(obj);
      const merged1 = Object.assign(consents);
      c1 = true;
    }
  },
  OVERLAY_INITIALIZE: function handleOverlayInitialize(user) {
    const id = user.user.id;
    if (userId !== id) {
      if (null != tmp) {
        obj = {};
        c0 = false;
        c1 = false;
        consentRequired = null;
        userId = null;
        closure_5 = closure_5 + 1;
      }
      userId = id;
    }
    obj = {};
    const merged = Object.assign(user.consents);
    c0 = true;
  },
  UPDATE_CONSENTS: function handleUpdateConsents(arg0) {
    ({ consents, userId } = arg0);
    if (null == userId) {
      return false;
    } else {
      if (userId !== userId) {
        if (null != userId) {
          obj = {};
          c0 = false;
          c1 = false;
          consentRequired = null;
          userId = null;
          closure_5 = closure_5 + 1;
        }
      }
      obj = {};
      const merged = Object.assign(consents);
      c0 = true;
    }
  },
  SET_CONSENT_REQUIRED: function handleConsentRequired(consentRequired) {
    consentRequired = consentRequired.consentRequired;
  },
  LOGOUT: handleLogout,
  MULTI_ACCOUNT_SWITCH_START: handleLogout
};
const consentStore = new ConsentStore(DispatcherDefault, obj);
const size = fn(2);
const result = size.fileFinishedImporting("stores/ConsentStore.tsx");

export default consentStore;