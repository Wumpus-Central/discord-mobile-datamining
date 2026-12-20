// === Module 16389: ? ===

// Module 16389
import _mod16386 from "module_16386" /* 16386 */;


export default (arg0, arg1) => {
  const tmp = new _mod16386(arg0, arg1);
  return new _mod16386(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};