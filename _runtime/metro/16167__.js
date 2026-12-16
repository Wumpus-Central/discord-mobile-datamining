// === Module 16167: ? ===

// Module 16167
import _mod16164 from "module_16164" /* 16164 */;


export default (arg0, arg1) => {
  const tmp = new _mod16164(arg0, arg1);
  return new _mod16164(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};