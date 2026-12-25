// === Module 16530: ? ===

// Module 16530
import _mod16527 from "module_16527" /* 16527 */;


export default (arg0, arg1) => {
  const tmp = new _mod16527(arg0, arg1);
  return new _mod16527(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};