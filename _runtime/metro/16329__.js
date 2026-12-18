// === Module 16329: ? ===

// Module 16329
import _mod16326 from "module_16326" /* 16326 */;


export default (arg0, arg1) => {
  const tmp = new _mod16326(arg0, arg1);
  return new _mod16326(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};