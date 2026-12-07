// === Module 15943: ? ===

// Module 15943
import _mod15940 from "module_15940" /* 15940 */;


export default (arg0, arg1) => {
  const tmp = new _mod15940(arg0, arg1);
  return new _mod15940(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};