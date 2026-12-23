// === Module 16500: prerelease ===

// Module 16500 (prerelease)
import _mod16486 from "module_16486" /* 16486 */;


export default (arg0, arg1) => {
  const tmp = _mod16486(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};