// === Module 16148: prerelease ===

// Module 16148 (prerelease)
import _mod16134 from "module_16134" /* 16134 */;


export default (arg0, arg1) => {
  const tmp = _mod16134(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};