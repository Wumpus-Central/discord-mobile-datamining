// === Module 16511: prerelease ===

// Module 16511 (prerelease)
import _mod16497 from "module_16497" /* 16497 */;


export default (arg0, arg1) => {
  const tmp = _mod16497(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};