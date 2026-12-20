// === Module 16370: prerelease ===

// Module 16370 (prerelease)
import _mod16356 from "module_16356" /* 16356 */;


export default (arg0, arg1) => {
  const tmp = _mod16356(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};