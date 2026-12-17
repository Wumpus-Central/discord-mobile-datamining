// === Module 16187: prerelease ===

// Module 16187 (prerelease)
import _mod16173 from "module_16173" /* 16173 */;


export default (arg0, arg1) => {
  const tmp = _mod16173(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};