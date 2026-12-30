// === Module 16652: ? ===

// Module 16652
import _mod16649 from "module_16649" /* 16649 */;


export default (arg0, arg1) => {
  const tmp = new _mod16649(arg0, arg1);
  return new _mod16649(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};