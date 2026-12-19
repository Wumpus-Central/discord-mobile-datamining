// discord_app/modules/conjure/secrets/conjureSecretsRequests.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4434 from "../intl/ConjureUntranslated.messages.js";
import conjureWorkerFetch from "../connection/conjureWorkerFetch.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_7 = async function _submitProjectSecrets(arg0) {
  closure_0 = arg0;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c6 === 2) {
      c6 = 3;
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
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = undefined;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            const obj5 = { method: "PUT", json };
            c5 = 1;
            c6 = 1;
            const obj6 = {
              value: conjureWorkerFetch.fetchConjureWorker(closure_0, "/agent/secrets", obj5),
              done: false,
            };
            return obj6;
          }
        } else {
          if (1 === tmp7) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_130_0 = value;
              if (410 === closure_130_0.status) {
                throw new closure_131_5("secret request expired");
              } else if (closure_130_0.ok) {
                c6 = 3;
                return { value: "JSON", done: "+95" };
              } else {
                closure_130_1 = null;
                c4 = 1;
                c5 = 3;
                c6 = 1;
                const obj8 = { value: closure_130_0.text(), done: false };
                return obj8;
              }
            }
          } else if (2 === tmp7) {
            c4 = 0;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_130_2 = value.trim();
            let tmp10 = "" !== closure_130_2;
            if (tmp10) {
              tmp10 = closure_130_2.length <= 300;
            }
            if (tmp10) {
              tmp10 = !closure_130_2.startsWith("<");
            }
            if (tmp10) {
              closure_130_1 = closure_130_2;
            }
            c4 = 0;
          }
          throw new closure_131_6(closure_130_0.status, closure_130_1);
        }
      } catch (tmp36) {
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp36;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
const re4 = /^secret "([A-Z][A-Z0-9_]{0,63})" /;
const prototype = function ConjureSecretRequestExpiredError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {}
const prototype2 = function ConjureSecretSaveError(status, detail) {
  const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
  tmp3.status = status;
  tmp3.detail = detail;
  return tmp3;
}.prototype;
class prototype2 extends Error {}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/secrets/conjureSecretsRequests.tsx");

export const ConjureSecretRequestExpiredError = prototype;
export const ConjureSecretSaveError = prototype2;
export function conjureSecretsSaveErrorMessage(detail, fields) {
  if (detail instanceof prototype2) {
    if (null != detail.detail) {
      const match = re4.exec(detail.detail);
      if (null != match) {
        if (null != fields) {
          const found = fields.find((name) => name.name === match[1]);
          if (null != found) {
            detail = detail.detail;
            const _HermesInternal = HermesInternal;
            return '"' + found.label + '"' + detail.slice(match[0].length - 1);
          }
        }
      }
      return detail.detail;
    }
  }
  const intl = util.intl;
  return intl.string(_modDef4434.IrMuew);
}
export function submitProjectSecrets() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
