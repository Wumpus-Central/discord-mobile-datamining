// === Module 16006: prerelease ===

// Module 16006 (prerelease)
import _mod15992 from "module_15992" /* 15992 */;


export default (arg0, arg1) => {
  const tmp = _mod15992(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};