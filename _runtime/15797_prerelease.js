// === Module 15797: prerelease ===

// Module 15797 (prerelease)
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1) => {
  const tmp = _mod15783(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};