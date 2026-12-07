// === Module 15924: prerelease ===

// Module 15924 (prerelease)
import _mod15910 from "module_15910" /* 15910 */;


export default (arg0, arg1) => {
  const tmp = _mod15910(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};