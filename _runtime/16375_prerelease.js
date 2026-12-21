// === Module 16375: prerelease ===

// Module 16375 (prerelease)
import _mod16361 from "module_16361" /* 16361 */;


export default (arg0, arg1) => {
  const tmp = _mod16361(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};