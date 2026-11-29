// === Module 15544: ? ===

// Module 15544
import _mod15541 from "module_15541" /* 15541 */;


export default (arg0, arg1) => {
  const tmp = new _mod15541(arg0, arg1);
  return new _mod15541(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};