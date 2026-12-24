// === Module 19853: createConjureProjectAndOpen ===

// Module 19853 (createConjureProjectAndOpen)
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

let closure_3 = async function _createConjureProjectAndOpen(arg0) {
  let start = arg0;
  c3 = 0;
  c4 = 0;
  let iter = (async (arg0) => {
    closure_1 = tmp2;
    const start2 = start.start;
    closure_129_1 = Object.assign(start, Object.assign({ start: 0 }));
    await "formatToPlainString";
    await closure_130_0(closure_130_1[1])(closure_129_1);
    closure_129_2 = value;
    await start2(closure_129_2);
    return closure_129_2;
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