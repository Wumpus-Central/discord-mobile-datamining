// discord_app/modules/activities/createProxyTicket.tsx
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import EmbeddedSurfaceType from "../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getURLForApplicationDefault from "getURLForApplication.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";

require = fn;
let closure_8 = async function _createProxyTicket() {
  await takeProxyTicket(closure_0, closure_1, closure_2, closure_3);
  return value.ticket;
};
function takeProxyTicket() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_10 = async function _takeProxyTicket(arg0) {
  if (c11 === 2) {
    c11 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c11 = 2;
      if (0 === c10) {
        if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c11 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_8 = tmp3;
          closure_7 = tmp7;
          closure_135_0 = closure_0;
          closure_135_1 = closure_1;
          closure_135_2 = closure_2;
          closure_135_3 = undefined;
          if (null == closure_3) {
            if (closure_2 !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
              const tmp45 = prefetchKey(closure_0, closure_1, closure_2);
              value = map.get(tmp45);
              map.delete(tmp45);
              if (null != value) {
                const _Date = Date;
                if (value.expiresAt > Date.now()) {
                  c9 = 1;
                  c10 = 4;
                  c11 = 1;
                  const obj4 = { value: value.ticket, done: false };
                  return obj4;
                }
              }
            }
          }
          const value2 = {};
          c10 = 1;
          c11 = 1;
          const obj5 = { value: mintProxyTicket(closure_0, closure_1, closure_2, closure_3, closure_4), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c11 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          value2.ticket = value;
          value2.prefetched = false;
          c11 = 3;
          const obj7 = { value: value2, done: true };
          return obj7;
        }
      } else {
        if (2 === tmp7) {
          c9 = 0;
        } else if (3 === tmp7) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            value.ticket = value;
            value.prefetched = false;
            c11 = 3;
            const obj9 = { value, done: true };
            return obj9;
          }
        } else if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 0;
          c11 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          closure_135_3 = value;
          if (null == closure_135_3) {
            c9 = 0;
          }
        }
        const obj = { ticket: closure_135_3, prefetched: true };
        c9 = 0;
        c11 = 3;
        const obj11 = { value: obj, done: true };
        return obj11;
      }
      value = {};
      closure_136_13(closure_135_0, closure_135_1, closure_135_2);
      c10 = 3;
      c11 = 1;
    } catch (tmp29) {
      if (tmp4 === c9) {
        c11 = tmp2;
        throw tmp29;
      } else {
        c10 = tmp;
      }
    }
  }
};
let closure_11 = async function _prefetchProxyTicket(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = undefined;
          closure_131_1 = undefined;
          const tmp39 = prefetchKey(closure_0, closure_1, closure_2);
          closure_131_0 = tmp39;
          value = map.get(tmp39);
          if (null != value) {
            const _Date = Date;
            if (value.expiresAt > Date.now()) {
              c8 = 3;
              const obj4 = { value: { alreadyPrefetched: true }, done: true };
              return obj4;
            }
          }
          const tmp23 = mintProxyTicket(closure_0, closure_1, closure_2);
          const obj5 = { ticket: tmp23, expiresAt: null };
          const _Date2 = Date;
          obj5.expiresAt = Date.now() + 60000;
          closure_131_1 = obj5;
          const result = map.set(tmp39, obj5);
          c6 = 1;
          c7 = 2;
          c8 = 1;
          const obj6 = { value: tmp23, done: false };
          return obj6;
        }
      } else if (1 === tmp7) {
        c6 = 0;
        closure_131_2 = closure_5;
        if (closure_132_7.get(closure_131_0) === closure_131_1) {
          closure_132_7.delete(closure_131_0);
        }
        throw closure_131_2;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c8 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c6 = 0;
        c8 = 3;
        const obj = { value: { alreadyPrefetched: false }, done: true };
        return obj;
      }
    } catch (tmp26) {
      closure_5 = tmp26;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp26;
      } else {
        c7 = tmp;
      }
    }
  }
};
function prefetchKey(arg0, arg1, arg2) {
  let str = arg1;
  items = [AuthenticationStore.getId(), arg0, ,];
  if (arg1 == null) {
    str = "";
  }
  let str2 = arg2;
  items[2] = str;
  if (arg2 == null) {
    str2 = "";
  }
  items[3] = str2;
  return items.join(":");
}
function mintProxyTicket() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_14 = async function _mintProxyTicket(arg0) {
  closure_0 = arg0;
  closure_2 = arg2;
  closure_3 = arg3;
  c6 = 0;
  c5 = 0;
  return (async (arg0, value, arg2, arg3, arg4) => {
    if (dependencyMap !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
      (function prewarmApplication(arg0) {
        const tmp = closure_1_15(arg0);
        if (null != tmp) {
          const _fetch = fetch;
          const obj = closure_1_0(5434);
          obj.ignoreErrors(
            fetch(closure_1_0(7922).withTraceGrant(tmp), { method: "GET", mode: "no-cors", credentials: "omit" }),
          );
          const obj2 = closure_1_0(7922);
        }
      })(closure_0);
    }
    const obj5 = { use_stateless_ticket: true };
    if (null != closure_3) {
      ({ channelId: obj3.invite_channel_id, messageId: obj3.invite_message_id } = closure_3);
    }
    if (null != channel_id) {
      obj5.channel_id = channel_id;
    }
    if (null != dependencyMap) {
      obj5.surface = dependencyMap;
      let tmp7 = dependencyMap === EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO;
      if (tmp7) {
        tmp7 = null != share_ticket;
      }
      if (tmp7) {
        obj5.share_ticket = share_ticket;
      }
    }
    const HTTP = HTTPUtils.HTTP;
    const request = {
      url: Endpoints.APPLICATION_PROXY_TICKET(closure_0),
      body: obj5,
      headers: (function getTraceGrantHeaders() {
        const launchTraceGrant = closure_1_0(7924).getLaunchTraceGrant();
        if (null != launchTraceGrant) {
          const obj2 = {};
          obj2[closure_1_6] = launchTraceGrant;
          return obj2;
        }
        const obj = closure_1_0(7924);
      })(),
      rejectWithError: true,
    };
    await HTTP.post(request);
    return value.body.ticket;
  })();
};
function getPrewarmURL(arg0) {
  const tmp2 = getURLForApplicationDefault(arg0);
  if (null == tmp2) {
    return null;
  } else {
    try {
      const _URL = URL;
      const str2 = new URL("/.discord/prewarm", tmp2);
      return str2.toString();
    } catch (err) {
      return tmp;
    }
  }
}
const Endpoints = fn(1071).Endpoints;
const TRACE_GRANT_HEADER = fn(7923).TRACE_GRANT_HEADER;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/activities/createProxyTicket.tsx");

export function createProxyTicket() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { takeProxyTicket };
export function prefetchProxyTicket() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function rememberProxyTicket(proxy_ticket, id, CONJURE_UNKNOWN_CHANNEL, APP_CHANNEL) {
  let str = CONJURE_UNKNOWN_CHANNEL;
  items = [AuthenticationStore.getId(), id, ,];
  if (CONJURE_UNKNOWN_CHANNEL == null) {
    str = "";
  }
  let str2 = APP_CHANNEL;
  items[2] = str;
  if (APP_CHANNEL == null) {
    str2 = "";
  }
  items[3] = str2;
  const obj = { ticket: null, expiresAt: null };
  const joined = items.join(":");
  obj.ticket = Promise.resolve(proxy_ticket);
  obj.expiresAt = Date.now() + 60000;
  const result = map.set(joined, obj);
}
export function getProxyTicketURL(arg0) {
  const aPIBaseURL = HTTPUtils.getAPIBaseURL();
  return aPIBaseURL + Endpoints.APPLICATION_PROXY_TICKET(arg0);
}
export { getPrewarmURL };
