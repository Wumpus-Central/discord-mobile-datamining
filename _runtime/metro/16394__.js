// === Module 16394: ? ===

// Module 16394
import _mod16391 from "module_16391" /* 16391 */;


export default (arg0, arg1) => {
  const tmp = new _mod16391(arg0, arg1);
  return new _mod16391(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};