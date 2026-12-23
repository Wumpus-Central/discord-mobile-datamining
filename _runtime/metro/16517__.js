// === Module 16517: ? ===

// Module 16517
import _mod16514 from "module_16514" /* 16514 */;


export default (arg0, arg1) => {
  const tmp = new _mod16514(arg0, arg1);
  return new _mod16514(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};