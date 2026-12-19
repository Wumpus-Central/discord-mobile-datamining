// discord_app/modules/conjure/external_connections/conjureExternalConnectionRequests.tsx
import conjureWorkerFetch from "../connection/conjureWorkerFetch.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = async function _requestExternalAuthorizeUrl(arg0) {
  closure_0 = arg0;
  c7 = 0;
  c8 = 0;
  c6 = 0;
  return (async (arg0, value) => {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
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
            closure_5 = tmp4;
            closure_4 = tmp9;
            closure_132_0 = undefined;
            closure_132_1 = undefined;
            closure_132_2 = undefined;
            c6 = 1;
            const obj4 = { method: "POST", json: null };
            const obj5 = { connection_type };
            obj4.json = obj5;
            c7 = 2;
            c8 = 1;
            const obj6 = { value: conjureWorkerFetch.fetchConjureWorker(closure_0, "/agent/external-auth/authorize-url", obj4), done: false };
            return obj6;
          }
        } else if (1 === tmp9) {
          c6 = 0;
          c8 = 3;
          const obj8 = { value: { type: "error", error: "unavailable" }, done: true };
          return obj8;
        } else if (2 === tmp9) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_132_0 = value;
            c6 = 0;
            if (closure_132_0.ok) {
              c6 = 3;
              c7 = 6;
              c8 = 1;
              const obj10 = { value: closure_132_0.json(), done: false };
              return obj10;
            } else {
              closure_132_2 = null;
              c6 = 2;
              const tmp29 = closure_133_0(closure_133_1[2]);
              closure_3 = tmp29;
              externalAuthErrorCode = tmp29.externalAuthErrorCode;
              c7 = 5;
              c8 = 1;
              const obj11 = { value: closure_132_0.json(), done: false };
              return obj11;
            }
          }
        } else {
          if (3 === tmp9) {
            c6 = 0;
            { type: "error", error: null }.error = closure_133_0(closure_133_1[2]).externalAuthErrorFor(closure_132_0.status, closure_132_2);
            c8 = 3;
            const obj13 = { type: "error", error: null };
            const obj7 = closure_133_0(closure_133_1[2]);
          } else if (4 === tmp9) {
            c6 = 0;
            c8 = 3;
            const obj14 = { value: { type: "error", error: "unavailable" }, done: true };
            return obj14;
          } else if (5 === tmp9) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 !== 2) {
              let error;
              if (value != null) {
                error = value.error;
              }
              closure_132_2 = externalAuthErrorCode(error);
              c6 = 0;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            let url;
            if (value != null) {
              url = value.url;
            }
            closure_132_1 = url;
            c6 = 0;
            if (typeof closure_132_1 !== "string") {
              c8 = 3;
            }
            const obj16 = { type: "url", url: closure_132_1 };
          }
          c6 = 0;
          c8 = 3;
          const obj17 = { value, done: true };
          return obj17;
        }
      } catch (tmp36) {
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp36;
        } else if (tmp2 === tmp37) {
          c7 = tmp2;
        } else if (tmp === tmp37) {
          c7 = tmp3;
        } else {
          c7 = tmp6;
        }
      }
    }
  })();
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/external_connections/conjureExternalConnectionRequests.tsx");

export function requestExternalAuthorizeUrl() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}