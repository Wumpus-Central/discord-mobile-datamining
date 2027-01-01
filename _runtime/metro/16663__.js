// === Module 16663: ? ===

// Module 16663
import _mod16655 from "module_16655" /* 16655 */;


export default (version, pre, major2, major2, major22) => {
  let tmp = major22;
  let tmp2 = major2;
  if (typeof major2 === "string") {
    tmp = major2;
    tmp2 = major2;
  }
  try {
    if (version instanceof _mod16655) {
      version = version.version;
    }
    const tmp72 = new _mod16655(version, tmp3);
    return tmp72.inc(pre, tmp2, tmp).version;
  } catch (err) {
    return null;
  }
};