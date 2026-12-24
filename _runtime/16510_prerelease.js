// === Module 16510: prerelease ===

// Module 16510 (prerelease)
import _mod16496 from "module_16496" /* 16496 */;


export default (arg0, arg1) => {
  const tmp = _mod16496(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};