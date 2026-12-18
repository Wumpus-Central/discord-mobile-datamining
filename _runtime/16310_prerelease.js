// === Module 16310: prerelease ===

// Module 16310 (prerelease)
import _mod16296 from "module_16296" /* 16296 */;


export default (arg0, arg1) => {
  const tmp = _mod16296(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};