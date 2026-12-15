// === Module 16151: ? ===

// Module 16151
import _mod16148 from "module_16148" /* 16148 */;


export default (arg0, arg1) => {
  const tmp = new _mod16148(arg0, arg1);
  return new _mod16148(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};