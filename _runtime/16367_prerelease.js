// === Module 16367: prerelease ===

// Module 16367 (prerelease)
import _mod16353 from "module_16353" /* 16353 */;


export default (arg0, arg1) => {
  const tmp = _mod16353(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};