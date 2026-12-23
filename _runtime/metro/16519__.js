// === Module 16519: ? ===

// Module 16519
import _mod16516 from "module_16516" /* 16516 */;


export default (arg0, arg1) => {
  const tmp = new _mod16516(arg0, arg1);
  return new _mod16516(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};