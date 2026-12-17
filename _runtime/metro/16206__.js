// === Module 16206: ? ===

// Module 16206
import _mod16203 from "module_16203" /* 16203 */;


export default (arg0, arg1) => {
  const tmp = new _mod16203(arg0, arg1);
  return new _mod16203(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};