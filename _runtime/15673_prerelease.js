// === Module 15673: prerelease ===

// Module 15673 (prerelease)
import _mod15659 from "module_15659" /* 15659 */;


export default (arg0, arg1) => {
  const tmp = _mod15659(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};