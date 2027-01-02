// === Module 16673: prerelease ===

// Module 16673 (prerelease)
import _mod16659 from "module_16659" /* 16659 */;


export default (arg0, arg1) => {
  const tmp = _mod16659(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};