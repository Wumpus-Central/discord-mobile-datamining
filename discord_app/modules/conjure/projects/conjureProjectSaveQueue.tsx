// === Module 10852: conjureProjectSaveQueue ===

// Module 10852 (conjureProjectSaveQueue)
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

let closure_2 = async function _settle() {
  c2 = 0;
  c1 = 0;
  c3 = 0;
  return (async (arg0) => {
    await value;
    if (1 === tmp6) {
      c3 = 0;
      c1 = 3;
    } else if (arg0 === 1) {
      c1 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  })();
};
let closure_3 = async function _queueConjureProjectSave(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp3;
          value = tmp7;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_2 = map.get(closure_0);
          const tmp51 = asyncGeneratorStep(async () => {
            closure_0 = tmp4;
            await value;
            return closure_128_1();
          })();
          const tmp52 = (function settle() {
            const self = this;
            const apply = closure_1_2.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(tmp51);
          closure_130_3 = tmp52;
          const result = map.set(closure_0, tmp52);
          c5 = 1;
          c6 = 2;
          c7 = 1;
          const obj4 = { value: tmp51, done: false };
          return obj4;
        }
      } else if (1 === tmp7) {
        c5 = 0;
        if (closure_131_1.get(closure_130_0) === closure_130_3) {
          closure_131_1.delete(closure_130_0);
        }
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        if (closure_131_1.get(closure_130_0) === closure_130_3) {
          closure_131_1.delete(closure_130_0);
        }
        c7 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        c5 = 0;
        if (closure_131_1.get(closure_130_0) === closure_130_3) {
          closure_131_1.delete(closure_130_0);
        }
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp40) {
      closure_4 = tmp40;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp40;
      } else {
        c6 = tmp;
      }
    }
  }
};
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/conjureProjectSaveQueue.tsx");

export function queueConjureProjectSave() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}