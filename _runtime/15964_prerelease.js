// === Module 15964: prerelease ===

// Module 15964 (prerelease)
import _mod15950 from "module_15950" /* 15950 */;


export default (arg0, arg1) => {
  const tmp = _mod15950(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};