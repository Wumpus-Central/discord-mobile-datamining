// === Module 15983: ? ===

// Module 15983
import _mod15980 from "module_15980" /* 15980 */;


export default (arg0, arg1) => {
  const tmp = new _mod15980(arg0, arg1);
  return new _mod15980(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};