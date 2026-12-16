// discord_app/modules/conjure/archive/native/pickAndImportConjureProject.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
let closure_4 = async function _pickAndImportConjureProject(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp9 === 3) {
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
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp10;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          ({ guildId: closure_129_0, modelSettings: closure_129_1, onImporting: closure_129_2 } = closure_0);
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c4 = 1;
          c5 = 3;
          c6 = 1;
          const obj10 = { value: closure_130_0(closure_130_2[1]).pickConjureArchive(), done: false };
          return obj10;
        }
      } else if (2 === tmp10) {
        c4 = 0;
        const intl = closure_130_0(closure_130_2[3]).intl;
        closure_130_0(closure_130_2[2]).presentError(intl.string(closure_130_1(closure_130_2[4])["Q+l4Hv"]));
        c6 = 3;
        return { value: null, done: true };
      } else if (3 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj11 = { value, done: true };
          return obj11;
        } else {
          closure_129_3 = value;
          c4 = 0;
          if (null == closure_129_3) {
            c6 = 3;
            return { value: null, done: true };
          } else {
            closure_129_4 = closure_130_0(closure_130_2[1]).describeConjureArchiveRejection(closure_129_3);
            if (null != closure_129_4) {
              closure_130_0(closure_130_2[2]).presentError(closure_129_4);
              c6 = 3;
              return { value: null, done: true };
            } else {
              closure_129_2(true);
              c4 = 3;
              const obj12 = {
                guildId: closure_129_0,
                modelSettings: closure_129_1,
                archive: closure_129_3.bytes,
                fileName: closure_129_3.name,
              };
              c5 = 6;
              c6 = 1;
              const obj13 = { value: closure_130_1(closure_130_2[5])(obj12), done: false };
              return obj13;
            }
            const obj14 = closure_130_0(closure_130_2[1]);
          }
        }
      } else if (4 === tmp10) {
        c4 = 0;
        closure_129_2(false);
        throw closure_3;
      } else if (5 === tmp10) {
        c4 = 2;
        closure_129_5 = closure_3;
        const obj3 = closure_130_0(closure_130_2[2]);
        obj3.presentError(closure_130_0(closure_130_2[5]).describeImportAsNewProjectFailure(closure_129_5));
        c4 = 0;
        closure_129_2(false);
        c6 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        closure_129_2(false);
        c6 = 3;
        const obj15 = { value, done: true };
        return obj15;
      } else {
        c4 = 0;
        closure_129_2(false);
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp53) {
      closure_3 = tmp53;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp53;
      } else if (tmp2 === tmp55) {
        c5 = tmp;
      } else if (tmp === tmp55) {
        c5 = tmp7;
      } else {
        c5 = tmp6;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/archive/native/pickAndImportConjureProject.tsx");

export default function pickAndImportConjureProject() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
