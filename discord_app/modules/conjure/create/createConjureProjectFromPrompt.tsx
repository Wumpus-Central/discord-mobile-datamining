// discord_app/modules/conjure/create/createConjureProjectFromPrompt.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureCreateErrors from "ConjureCreateErrors.tsx";
import createConjureProjectAndOpenDefault from "createConjureProjectAndOpen.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
const sendUserMessage = fn(8053).sendUserMessage;
const prototype = function ConjurePromptUploadError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProjectFromPrompt.tsx");

export default function createConjureProjectFromPrompt(arg0) {
  ({ prompt: require, upload: importDefault, startedAt: dependencyMap, optimisticNonce: asyncGeneratorStep } = arg0);
  ({ guildId, modelSettings } = arg0);
  let obj = { guildId, modelSettings, start: null };
  closure_4 = asyncGeneratorStep(async (arg0) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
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
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp6;
            closure_129_0 = closure_0;
            closure_129_1 = [];
            if (null != importDefault) {
              c3 = 1;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: tmp45(tmp44), done: false };
              return obj5;
            }
          }
        } else if (1 === tmp9) {
          c3 = 2;
          c4 = 4;
          c5 = 1;
          const obj6 = { value: closure_0(tmp4[3]).deleteProject(closure_129_0), done: false };
          return obj6;
        } else {
          if (2 === tmp9) {
            c3 = 0;
          } else if (3 === tmp9) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_129_1 = value;
              c3 = 0;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          throw new c5();
        }
        if (null != closure_130_2) {
          const obj8 = { startedAt: closure_130_2, optimisticNonce: closure_130_3 };
        }
        c4(closure_129_0, closure_130_0, closure_129_1, tmp28);
        c5 = 3;
        return { value: "JSON", done: null };
      } catch (tmp37) {
        if (tmp5 === c3) {
          c5 = tmp3;
          throw tmp37;
        } else if (tmp2 === tmp38) {
          c4 = tmp2;
        } else {
          c4 = tmp;
        }
      }
    }
  });
  obj.start = function start() {
    const self = this;
    const apply = closure_4.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  return createConjureProjectAndOpenDefault(obj);
}
export function describeConjurePromptCreateFailure(reason) {
  if (reason instanceof prototype) {
    const intl = util.intl;
    let stringResult = intl.string(_modDef4499["903H7m"]);
  } else {
    stringResult = ConjureCreateErrors.getConjureCreateErrorMessage(reason);
    const tmpResult = ConjureCreateErrors;
  }
  return stringResult;
}
