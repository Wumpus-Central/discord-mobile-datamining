// _runtime/16511_prerelease.js
import _mod16497 from "metro/16497__.js";

export default (arg0, arg1) => {
  const tmp = _mod16497(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
