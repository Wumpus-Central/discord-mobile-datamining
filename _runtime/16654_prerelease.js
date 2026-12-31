// === Module 16654: prerelease ===

// Module 16654 (prerelease)
import _mod16640 from "module_16640" /* 16640 */;


export default (arg0, arg1) => {
  const tmp = _mod16640(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};