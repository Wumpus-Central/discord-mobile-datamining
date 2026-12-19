// === Module 16386: ? ===

// Module 16386
import _mod16383 from "module_16383" /* 16383 */;


export default (arg0, arg1) => {
  const tmp = new _mod16383(arg0, arg1);
  return new _mod16383(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};