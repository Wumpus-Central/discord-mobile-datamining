// === Module 15815: ? ===

// Module 15815
import _mod15812 from "module_15812" /* 15812 */;


export default (arg0, arg1) => {
  const tmp = new _mod15812(arg0, arg1);
  return new _mod15812(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};