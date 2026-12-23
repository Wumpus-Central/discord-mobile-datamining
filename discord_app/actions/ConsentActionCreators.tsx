// discord_app/actions/ConsentActionCreators.tsx
import DispatcherDefault from "../Dispatcher.tsx";
import util from "../intl/index.native.tsx";
import ConsentStore from "../stores/ConsentStore.tsx";
import UserStore from "../stores/UserStore.tsx";

require = fn;
function handleRequestFailure(status) {
  if (status.status >= 500) {
    if (status.status <= 599) {
      const intl2 = util.intl;
      let message = intl2.string(util.t.cvJdtg);
    }
    const _Error = Error;
    const error = new Error(message);
    throw error;
  }
  if (null != status) {
    if (null != status.body) {
      if (null != status.body.message) {
        message = status.body.message;
      }
    }
  }
  const intl = util.intl;
  message = intl.string(util.t.cvJdtg);
}
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("actions/ConsentActionCreators.tsx");

export function fetchConsents() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const sessionVersion = ConsentStore.sessionVersion;
  const HTTP = id(1289).HTTP;
  const obj = {
    url: Endpoints.SETTINGS_CONSENT,
    oldFormErrors: true,
    rejectWithError: id(1289).rejectWithMigratedError(),
  };
  value = HTTP.get(obj);
  return value.then(
    (body) => {
      let tmp = null != body && null != body.body;
      if (tmp) {
        tmp = null != id;
      }
      if (tmp) {
        const currentUser = UserStore.getCurrentUser();
        id = undefined;
        if (currentUser != null) {
          id = currentUser.id;
        }
        tmp = id === id;
      }
      if (tmp) {
        tmp = sessionVersion === ConsentStore.sessionVersion;
      }
      if (tmp) {
        const obj2 = { type: "UPDATE_CONSENTS", userId: id, consents: null };
        const obj3 = {};
        const merged = Object.assign(body.body);
        obj2.consents = obj3;
        DispatcherDefault.dispatch(obj2);
      }
      return body.body;
    },
    (body) => {
      const error = new Error(body.body.message);
      return Promise.reject(error);
    },
  );
}
export function setConsents(items, items2) {
  let currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const sessionVersion = ConsentStore.sessionVersion;
  const HTTP = id(1289).HTTP;
  const request = {
    url: Endpoints.SETTINGS_CONSENT,
    body: { grant: items, revoke: items2 },
    oldFormErrors: true,
    rejectWithError: id(1289).rejectWithMigratedError(),
  };
  let obj2 = id(1289);
  return HTTP.post(request).then((body) => {
    let tmp = null != body && null != body.body;
    if (tmp) {
      tmp = null != id;
    }
    if (tmp) {
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp = id === id;
    }
    if (tmp) {
      tmp = sessionVersion === ConsentStore.sessionVersion;
    }
    if (tmp) {
      const obj2 = { type: "UPDATE_CONSENTS", userId: id, consents: null };
      const obj3 = {};
      const merged = Object.assign(body.body);
      obj2.consents = obj3;
      DispatcherDefault.dispatch(obj2);
    }
    return body.body;
  }, handleRequestFailure);
}
