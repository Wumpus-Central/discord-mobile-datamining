// === Module 15525: prerelease ===

// Module 15525 (prerelease)
import _mod15511 from "module_15511" /* 15511 */;


export default (arg0, arg1) => {
  const tmp = _mod15511(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};