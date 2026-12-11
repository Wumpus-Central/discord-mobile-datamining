// === Module 16043: ? ===

// Module 16043
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1) => {
  const tmp = new _mod16040(arg0, arg1);
  return new _mod16040(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};