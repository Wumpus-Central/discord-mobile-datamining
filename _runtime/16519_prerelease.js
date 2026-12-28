// === Module 16519: prerelease ===

// Module 16519 (prerelease)
import _mod16505 from "module_16505" /* 16505 */;


export default (arg0, arg1) => {
  const tmp = _mod16505(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};