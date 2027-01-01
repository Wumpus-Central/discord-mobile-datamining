// === Module 16668: prerelease ===

// Module 16668 (prerelease)
import _mod16654 from "module_16654" /* 16654 */;


export default (arg0, arg1) => {
  const tmp = _mod16654(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};