// discord_app/modules/activities/createProxyTicket.tsx
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import EmbeddedSurfaceType from "../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getURLForApplicationDefault from "getURLForApplication.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";

require = fn;
function canReuse(monotonic) {
  let tmp = performance.now() <= monotonic.monotonic;
  if (tmp) {
    const _Date = Date;
    tmp = Date.now() <= monotonic.wall;
  }
  return tmp;
}
let closure_9 = async function _createProxyTicket() {
  await takeProxyTicket(closure_0, closure_1, closure_2, closure_3);
  return value.ticket;
};
function takeProxyTicket() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _takeProxyTicket(arg0) {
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
      return { value: "JSON", done: "+95" };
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
          let ticket;
          let reuseUntil;
          if (null == closure_3) {
            if (closure_2 !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
              const tmp52 = prefetchKey(closure_0, closure_1, closure_2);
              value = map.get(tmp52);
              map.delete(tmp52);
              if (null != value) {
                c9 = 1;
                c10 = 4;
                c11 = 1;
                const obj4 = { value, done: false };
                return obj4;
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
          value2.ticket = value.ticket;
          value2.prefetched = false;
          c11 = 3;
          const obj7 = { value: value2, done: true };
          return obj7;
        }
      } else if (2 === tmp7) {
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
          value.ticket = value.ticket;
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
        ticket = closure_135_3.ticket;
        reuseUntil = closure_135_3.reuseUntil;
        if (null == ticket) {
          c9 = 0;
        }
        const obj = { ticket, prefetched: true };
        c9 = 0;
        c11 = 3;
        const obj11 = { value: obj, done: true };
        return obj11;
      }
      value = {};
      closure_136_14(closure_135_0, closure_135_1, closure_135_2);
      c10 = 3;
      c11 = 1;
    } catch (tmp33) {
      if (tmp4 === c9) {
        c11 = tmp2;
        throw tmp33;
      } else {
        c10 = tmp;
      }
    }
  }
};
let closure_12 = async function _prefetchProxyTicket(arg0) {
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
      return { value: "JSON", done: "+95" };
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
          closure_131_2 = undefined;
          const tmp83 = prefetchKey(closure_0, closure_1, closure_2);
          closure_131_0 = tmp83;
          value = map.get(tmp83);
          if (!(value instanceof Promise)) {
            let reuseUntil;
            if (value != null) {
              reuseUntil = value.reuseUntil;
            }
            const tmp62 = mintProxyTicket(closure_0, closure_1, closure_2);
            closure_131_2 = tmp62;
            const result = map.set(tmp83, tmp62);
            c6 = 1;
            c7 = 2;
            c8 = 1;
            const obj = { value: tmp62, done: false };
            return obj;
          }
          c8 = 3;
          const obj4 = { value: { alreadyPrefetched: true }, done: true };
          return obj4;
        }
      } else if (1 === tmp7) {
        c6 = 0;
        if (closure_132_7.get(closure_131_0) === closure_131_2) {
          let reuseUntil1;
          if (closure_131_1 != null) {
            reuseUntil1 = closure_131_1.reuseUntil;
          }
          if (null != reuseUntil1) {
            const result1 = closure_132_7.set(closure_131_0, closure_131_1);
          } else {
            closure_132_7.delete(closure_131_0);
          }
        }
        throw closure_5;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        if (closure_132_7.get(closure_131_0) !== closure_131_2) {
          c8 = 3;
        } else {
          let reuseUntil2;
          if (closure_131_1 != null) {
            reuseUntil2 = closure_131_1.reuseUntil;
          }
          if (null == reuseUntil2) {
            closure_132_7.delete(closure_131_0);
          }
        }
        const result2 = closure_132_7.set(closure_131_0, closure_131_1);
      } else {
        closure_131_1 = value;
        c6 = 0;
        if (closure_132_7.get(closure_131_0) !== closure_131_2) {
          c8 = 3;
        } else {
          let reuseUntil3;
          if (closure_131_1 != null) {
            reuseUntil3 = closure_131_1.reuseUntil;
          }
          if (null == reuseUntil3) {
            closure_132_7.delete(closure_131_0);
          }
        }
        const result3 = closure_132_7.set(closure_131_0, closure_131_1);
      }
    } catch (tmp65) {
      closure_5 = tmp65;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp65;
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
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_15 = async function _mintProxyTicket(arg0) {
  closure_0 = arg0;
  closure_2 = arg2;
  closure_3 = arg3;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2, arg3, arg4) => {
    closure_5 = tmp2;
    if (dependencyMap !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
      (function prewarmApplication(arg0) {
        const tmp = closure_1_16(arg0);
        if (null != tmp) {
          const _fetch = fetch;
          const obj = closure_1_0(5391);
          obj.ignoreErrors(
            fetch(closure_1_0(7910).withTraceGrant(tmp), { method: "GET", mode: "no-cors", credentials: "omit" }),
          );
          const obj2 = closure_1_0(7910);
        }
      })(closure_0);
    }
    const obj4 = { use_stateless_ticket: true };
    if (null != closure_3) {
      ({ channelId: obj5.invite_channel_id, messageId: obj5.invite_message_id } = closure_3);
    }
    if (null != channel_id) {
      obj4.channel_id = channel_id;
    }
    if (null != dependencyMap) {
      obj4.surface = dependencyMap;
      let tmp16 = dependencyMap === EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO;
      if (tmp16) {
        tmp16 = null != share_ticket;
      }
      if (tmp16) {
        obj4.share_ticket = share_ticket;
      }
    }
    const HTTP = HTTPUtils.HTTP;
    const request = {
      url: Endpoints.APPLICATION_PROXY_TICKET(closure_0),
      body: obj4,
      headers: (function getTraceGrantHeaders() {
        const launchTraceGrant = closure_1_0(7912).getLaunchTraceGrant();
        if (null != launchTraceGrant) {
          const obj2 = {};
          obj2[closure_1_6] = launchTraceGrant;
          return obj2;
        }
        const obj = closure_1_0(7912);
      })(),
      rejectWithError: true,
    };
    await HTTP.post(request);
    closure_133_0 = value;
    const _Date2 = Date;
    const headers = closure_133_0.headers;
    const parsed = Date.parse(closure_133_0.body.expires_at);
    if (headers != null) {
      const date = headers.date;
    }
    closure_133_1 = parsed - Date.parse(date) - 15000;
    let obj = { ticket: closure_133_0.body.ticket, reuseUntil: null };
    const _Number = Number;
    let tmp10 = null;
    if (Number.isFinite(closure_133_1)) {
      const obj8 = { monotonic: null, wall: null };
      const _performance = performance;
      obj8.monotonic = performance.now() + closure_133_1;
      const _Date = Date;
      obj8.wall = Date.now() + closure_133_1;
      tmp10 = obj8;
    }
    obj.reuseUntil = tmp10;
    return obj;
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
const TRACE_GRANT_HEADER = fn(7911).TRACE_GRANT_HEADER;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/activities/createProxyTicket.tsx");

export function createProxyTicket() {
  const self = this;
  const apply = closure_9.apply;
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
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getProxyTicketURL(arg0) {
  const aPIBaseURL = HTTPUtils.getAPIBaseURL();
  return aPIBaseURL + Endpoints.APPLICATION_PROXY_TICKET(arg0);
}
export { getPrewarmURL };
