// discord_app/modules/conjure/archive/native/pickAndImportConjureProject.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
function importArchiveBlob() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_5 = async function _importArchiveBlob(arg0) {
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
      return { value: "JSON", done: null };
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
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp8;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          ({
            guildId: closure_129_0,
            modelSettings: closure_129_1,
            archive: closure_129_2,
            onImporting: closure_129_3,
          } = closure_0);
          closure_129_4 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_129_4 = closure_130_0(closure_130_2[1]).describeConjureArchiveRejection(closure_129_2);
          if (null != closure_129_4) {
            closure_130_0(closure_130_2[2]).presentError(closure_129_4);
            c6 = 3;
            return { value: null, done: true };
          } else {
            closure_129_3(true);
            c4 = 2;
            const obj8 = {
              guildId: closure_129_0,
              modelSettings: closure_129_1,
              archive: closure_129_2.bytes,
              fileName: closure_129_2.name,
            };
            c5 = 4;
            c6 = 1;
            const obj9 = { value: closure_130_1(closure_130_2[3])(obj8), done: false };
            return obj9;
          }
          const obj10 = closure_130_0(closure_130_2[1]);
        }
      } else if (2 === tmp8) {
        c4 = 0;
        closure_129_3(false);
        throw closure_3;
      } else if (3 === tmp8) {
        c4 = 1;
        closure_129_5 = closure_3;
        const obj3 = closure_130_0(closure_130_2[2]);
        obj3.presentError(closure_130_0(closure_130_2[3]).describeImportAsNewProjectFailure(closure_129_5));
        c4 = 0;
        closure_129_3(false);
        c6 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        closure_129_3(false);
        c6 = 3;
        const obj11 = { value, done: true };
        return obj11;
      } else {
        c4 = 0;
        closure_129_3(false);
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp40) {
      closure_3 = tmp40;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp40;
      } else if (tmp2 === tmp42) {
        c5 = tmp;
      } else {
        c5 = tmp3;
      }
    }
  }
};
let closure_6 = async function _pickAndImportConjureProject(arg0) {
  if (c5 === 2) {
    c5 = 3;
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          ({ guildId: closure_129_0, modelSettings: closure_129_1, onImporting: closure_129_2 } = closure_0);
          closure_129_3 = undefined;
          c4 = 1;
          c5 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c3 = 1;
          c4 = 3;
          c5 = 1;
          const obj7 = { value: closure_130_0(closure_130_2[1]).pickConjureArchive(), done: false };
          return obj7;
        }
      } else if (2 === tmp7) {
        c3 = 0;
        const intl = closure_130_0(closure_130_2[4]).intl;
        closure_130_0(closure_130_2[2]).presentError(intl.string(closure_130_1(closure_130_2[5])["Q+l4Hv"]));
        c5 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_129_3 = value;
        c3 = 0;
        let tmp10 = null;
        if (null != closure_129_3) {
          const obj = {
            guildId: closure_129_0,
            modelSettings: closure_129_1,
            archive: closure_129_3,
            onImporting: closure_129_2,
          };
          tmp10 = closure_130_4(obj);
        }
        c5 = 3;
        const obj9 = { value: tmp10, done: true };
        return obj9;
      }
    } catch (tmp30) {
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp30;
      } else {
        c4 = tmp;
      }
    }
  }
};
let closure_7 = async function _importPickedConjureArchiveFile(arg0) {
  if (c5 === 2) {
    c5 = 3;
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          ({
            guildId: closure_129_0,
            modelSettings: closure_129_1,
            file: closure_129_2,
            onImporting: closure_129_3,
          } = closure_0);
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          c4 = 1;
          c5 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c3 = 1;
          const uri = closure_129_2.uri;
          const uri2 = closure_129_2.uri;
          if (uri.startsWith("/")) {
            const _HermesInternal = HermesInternal;
            let combined = "file://" + uri2;
          } else {
            combined = uri2;
          }
          closure_129_5 = combined;
          const _fetch = fetch;
          const response = fetch(closure_129_5);
          c4 = 3;
          c5 = 1;
        }
      } else if (2 === tmp7) {
        c3 = 0;
        const intl = closure_130_0(closure_130_2[4]).intl;
        closure_130_0(closure_130_2[2]).presentError(intl.string(closure_130_1(closure_130_2[5])["Q+l4Hv"]));
        c5 = 3;
        return { value: null, done: true };
      } else if (3 === tmp7) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c4 = 4;
          c5 = 1;
          const obj7 = { value: value.blob(), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_129_4 = value;
        c3 = 0;
        const obj9 = { guildId: closure_129_0, modelSettings: closure_129_1, archive: null, onImporting: null };
        const obj10 = { bytes: closure_129_4, name: closure_129_2.name, contentType: closure_129_2.contentType };
        obj9.archive = obj10;
        obj9.onImporting = closure_129_3;
        c5 = 3;
        const obj = { value: closure_130_4(obj9), done: true };
        return obj;
      }
    } catch (tmp22) {
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp22;
      } else {
        c4 = tmp;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/archive/native/pickAndImportConjureProject.tsx");

export default function pickAndImportConjureProject() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function importPickedConjureArchiveFile() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
