// discord_app/modules/conjure/archive/conjureArchiveRequests.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import conjureWorkerFetch from "../connection/conjureWorkerFetch.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_6 = async function _exportProjectArchive(arg0) {
  closure_0 = arg0;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    closure_2 = tmp2;
    await conjureWorkerFetch.fetchConjureWorker(closure_0, "/agent/export", { query: { name } });
    closure_130_0 = value;
    if (!closure_130_0.ok) {
      throw new closure_131_4(closure_130_0.status);
    }
    await closure_130_0.blob();
    return value;
  })();
};
let closure_7 = async function _importProjectArchive(arg0) {
  closure_0 = arg0;
  closure_2 = arg2;
  c5 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp2;
            closure_3 = tmp3;
            closure_131_0 = closure_0;
            closure_131_1 = closure_2;
            closure_131_2 = undefined;
            const request = { method: "POST", headers: { "content-type": "application/octet-stream" }, body };
            c5 = 1;
            c6 = 1;
            const obj5 = {
              value: conjureWorkerFetch.fetchConjureWorker(closure_0, "/agent/import", request),
              done: false,
            };
            return obj5;
          }
        } else if (1 === tmp6) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_131_2 = value;
            if (closure_131_2.ok) {
              const intl = closure_132_0(closure_132_2[3]).intl;
              const obj7 = { fileName: closure_131_1 };
              c5 = 2;
              c6 = 1;
              const obj8 = {
                value: closure_132_0(closure_132_2[2]).sendConjureScopeMigrationMessage(
                  closure_131_0,
                  intl.formatToPlainString(closure_132_1(closure_132_2[4])["aiu+vS"], obj7),
                ),
                done: false,
              };
              return obj8;
            } else {
              throw new closure_132_5(closure_131_2.status);
            }
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp18) {
        c6 = tmp;
        throw tmp18;
      }
    }
  })();
};
const prototype = function ConjureExportError(status) {
  const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
  tmp3.status = status;
  return tmp3;
}.prototype;
class prototype extends Error {}
const prototype2 = function ConjureImportError(status) {
  const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
  tmp3.status = status;
  return tmp3;
}.prototype;
class prototype2 extends Error {}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/archive/conjureArchiveRequests.tsx");

export const ConjureExportError = prototype;
export const ConjureImportError = prototype2;
export function exportProjectArchive() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function importProjectArchive() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function describeImportFailure(importError) {
  let status = null;
  if (importError instanceof prototype2) {
    status = importError.status;
  }
  if (409 === status) {
    const intl3 = util.intl;
    let stringResult = intl3.string(_modDef4451.I94Q7H);
  } else if (400 === status) {
    const intl2 = util.intl;
    stringResult = intl2.string(_modDef4451.ZXWxwN);
  } else {
    const intl = util.intl;
    stringResult = intl.string(_modDef4451["Q+l4Hv"]);
  }
  return stringResult;
}
