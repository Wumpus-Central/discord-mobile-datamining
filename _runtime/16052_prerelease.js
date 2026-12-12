// === Module 16052: prerelease ===

// Module 16052 (prerelease)
import _mod16038 from "module_16038" /* 16038 */;


export default (arg0, arg1) => {
  const tmp = _mod16038(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};