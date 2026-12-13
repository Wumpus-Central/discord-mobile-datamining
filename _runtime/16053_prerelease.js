// === Module 16053: prerelease ===

// Module 16053 (prerelease)
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1) => {
  const tmp = _mod16039(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};