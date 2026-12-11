// === Module 16024: prerelease ===

// Module 16024 (prerelease)
import _mod16010 from "module_16010" /* 16010 */;


export default (arg0, arg1) => {
  const tmp = _mod16010(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};