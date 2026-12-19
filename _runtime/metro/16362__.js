// === Module 16362: ? ===

// Module 16362
import _mod16354 from "module_16354" /* 16354 */;


export default (version, pre, major2, major2, major22) => {
  let tmp = major22;
  let tmp2 = major2;
  if (typeof major2 === "string") {
    tmp = major2;
    tmp2 = major2;
  }
  try {
    if (version instanceof _mod16354) {
      version = version.version;
    }
    const tmp72 = new _mod16354(version, tmp3);
    return tmp72.inc(pre, tmp2, tmp).version;
  } catch (err) {
    return null;
  }
};