// === Module 15937: prerelease ===

// Module 15937 (prerelease)
import _mod15923 from "module_15923" /* 15923 */;


export default (arg0, arg1) => {
  const tmp = _mod15923(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};