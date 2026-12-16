// === Module 19639: createConjureProjectAndOpen ===

// Module 19639 (createConjureProjectAndOpen)
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

let closure_3 = async function _createConjureProjectAndOpen(arg0) {
  let start = arg0;
  c3 = 0;
  c4 = 0;
  let iter = (async (arg0) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp5;
            closure_1 = tmp2;
            let start2;
            closure_129_1 = undefined;
            start2 = start.start;
            closure_129_1 = Object.assign(start, Object.assign({ start: 0 }));
            closure_129_2 = undefined;
            c3 = 1;
            c4 = 1;
            return { value: "format", done: true };
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c3 = 2;
            c4 = 1;
            const obj6 = { value: closure_130_0(closure_130_1[1])(closure_129_1), done: false };
            return obj6;
          }
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_129_2 = value;
            c3 = 3;
            c4 = 1;
            const obj8 = { value: start2(closure_129_2), done: false };
            return obj8;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          c4 = 3;
          const obj = { value: closure_129_2, done: true };
          return obj;
        }
      } catch (tmp18) {
        c4 = tmp;
        throw tmp18;
      }
    }
  })();
  iter.next();
  return iter;
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProjectAndOpen.tsx");

export default function createConjureProjectAndOpen() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};