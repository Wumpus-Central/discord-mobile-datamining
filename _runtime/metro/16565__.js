// === Module 16565: ? ===

// Module 16565
import _mod16557 from "module_16557" /* 16557 */;


export default (version, pre, major2, major2, major22) => {
  let tmp = major22;
  let tmp2 = major2;
  if (typeof major2 === "string") {
    tmp = major2;
    tmp2 = major2;
  }
  try {
    if (version instanceof _mod16557) {
      version = version.version;
    }
    const tmp72 = new _mod16557(version, tmp3);
    return tmp72.inc(pre, tmp2, tmp).version;
  } catch (err) {
    return null;
  }
};