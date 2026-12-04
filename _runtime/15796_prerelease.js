// === Module 15796: prerelease ===

// Module 15796 (prerelease)
import _mod15782 from "module_15782" /* 15782 */;


export default (arg0, arg1) => {
  const tmp = _mod15782(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};