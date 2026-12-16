// discord_app/modules/conjure/archive/importConjureArchiveAsNewProject.tsx
import ConjureCreateErrors from "../create/ConjureCreateErrors.tsx";
import conjureArchiveRequests from "conjureArchiveRequests.tsx";
import createConjureProjectAndOpenDefault from "../create/createConjureProjectAndOpen.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
const prototype = function ConjureImportAsNewProjectError(importError) {
  const tmp2 = new tmp("import failed", new.target);
  tmp2.importError = importError;
  return tmp2;
}.prototype;
class prototype extends Error {}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/archive/importConjureArchiveAsNewProject.tsx");

export default function importConjureArchiveAsNewProject(arg0) {
  ({ archive: require, fileName: importDefault } = arg0);
  ({ guildId, modelSettings } = arg0);
  let obj = { guildId, modelSettings, start: null };
  dependencyMap = asyncGeneratorStep(async (arg0) => {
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp8;
            closure_129_0 = closure_0;
            c4 = 1;
            c5 = 3;
            c6 = 1;
            const obj6 = {
              value: closure_0(tmp4[2]).importProjectArchive(closure_0, require, importDefault),
              done: false,
            };
            return obj6;
          }
        } else if (1 === tmp8) {
          closure_129_1 = closure_3;
          c4 = 2;
          c5 = 4;
          c6 = 1;
          const obj7 = { value: closure_0(tmp4[3]).deleteProject(closure_129_0), done: false };
          return obj7;
        } else {
          if (2 === tmp8) {
            c4 = 0;
          } else if (3 === tmp8) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c4 = 0;
              c6 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          throw new c4(closure_129_1);
        }
      } catch (tmp26) {
        closure_3 = tmp26;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp26;
        } else if (tmp2 === tmp28) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  });
  obj.start = function start() {
    const self = this;
    const apply = closure_2.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  return createConjureProjectAndOpenDefault(obj);
}
export function describeImportAsNewProjectFailure(importError) {
  if (importError instanceof prototype) {
    let result = conjureArchiveRequests.describeImportFailure(importError.importError);
    const tmpResult = conjureArchiveRequests;
  } else {
    result = ConjureCreateErrors.getConjureCreateErrorMessage(importError);
    const tmpResult2 = ConjureCreateErrors;
  }
  return result;
}
