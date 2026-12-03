// === Module 15692: ? ===

// Module 15692
import _mod15689 from "module_15689" /* 15689 */;


export default (arg0, arg1) => {
  const tmp = new _mod15689(arg0, arg1);
  return new _mod15689(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};