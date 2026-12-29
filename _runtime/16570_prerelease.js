// === Module 16570: prerelease ===

// Module 16570 (prerelease)
import _mod16556 from "module_16556" /* 16556 */;


export default (arg0, arg1) => {
  const tmp = _mod16556(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};