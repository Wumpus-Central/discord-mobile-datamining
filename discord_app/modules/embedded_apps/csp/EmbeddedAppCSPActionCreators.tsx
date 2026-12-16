// discord_app/modules/embedded_apps/csp/EmbeddedAppCSPActionCreators.tsx
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import withTraceGrant from "../../frames/timing/withTraceGrant.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function getEmbeddedAppCSPURL(applicationRouterOrigin) {
  return "" + applicationRouterOrigin + "/.discord/csp.json";
}
let closure_6 = async function _readPolicy(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp8;
          closure_129_0 = closure_0;
          let body;
          c4 = 2;
          const HTTP = HTTPUtils.HTTP;
          const obj5 = {
            url: withTraceGrant.withTraceGrant(getEmbeddedAppCSPURL(closure_0)),
            rejectWithError: true,
            timeout: 5000,
          };
          c5 = 3;
          c6 = 1;
          const obj6 = { value: HTTP.get(obj5), done: false };
          return obj6;
        }
      } else if (1 === tmp8) {
        c4 = 0;
        closure_130_4.delete(closure_129_0);
        throw closure_3;
      } else if (2 === tmp8) {
        c4 = 1;
        closure_129_2 = closure_3;
        closure_130_1(closure_130_2[4]).captureException(closure_129_2);
        throw closure_129_2;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        closure_130_4.delete(closure_129_0);
        c6 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        body = value.body;
        const obj8 = { type: "EMBEDDED_APP_CSP_FETCH_SUCCESS", routerOrigin: closure_129_0, policy: body };
        closure_130_1(closure_130_2[3]).dispatch(obj8);
        c4 = 0;
        closure_130_4.delete(closure_129_0);
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp42) {
      closure_3 = tmp42;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp42;
      } else if (tmp2 === tmp44) {
        c5 = tmp2;
      } else {
        c5 = tmp;
      }
    }
  }
};
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/embedded_apps/csp/EmbeddedAppCSPActionCreators.tsx");

export const EMBEDDED_APP_CSP_READ_TIMEOUT_MS = 5000;
export { getEmbeddedAppCSPURL };
export function isEmbeddedAppCSPReadInFlight(applicationRouterOrigin) {
  return map.has(applicationRouterOrigin);
}
export function fetchEmbeddedAppCSP(arg0) {
  value = map.get(arg0);
  if (null == value) {
    const tmp2 = (function readPolicy() {
      const self = this;
      const apply = closure_1_6.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(arg0);
    const result = map.set(arg0, tmp2);
    value = tmp2;
  }
  return value;
}
