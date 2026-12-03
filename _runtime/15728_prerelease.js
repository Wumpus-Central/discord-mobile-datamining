// === Module 15728: prerelease ===

// Module 15728 (prerelease)
import _mod15714 from "module_15714" /* 15714 */;


export default (arg0, arg1) => {
  const tmp = _mod15714(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};