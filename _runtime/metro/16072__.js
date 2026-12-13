// === Module 16072: ? ===

// Module 16072
import _mod16069 from "module_16069" /* 16069 */;


export default (arg0, arg1) => {
  const tmp = new _mod16069(arg0, arg1);
  return new _mod16069(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};