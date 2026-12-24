// === Module 16529: ? ===

// Module 16529
import _mod16526 from "module_16526" /* 16526 */;


export default (arg0, arg1) => {
  const tmp = new _mod16526(arg0, arg1);
  return new _mod16526(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};