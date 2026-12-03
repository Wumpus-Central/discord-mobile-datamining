// === Module 15747: ? ===

// Module 15747
import _mod15744 from "module_15744" /* 15744 */;


export default (arg0, arg1) => {
  const tmp = new _mod15744(arg0, arg1);
  return new _mod15744(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};