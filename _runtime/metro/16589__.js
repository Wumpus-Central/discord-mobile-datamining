// === Module 16589: ? ===

// Module 16589
import _mod16586 from "module_16586" /* 16586 */;


export default (arg0, arg1) => {
  const tmp = new _mod16586(arg0, arg1);
  return new _mod16586(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};