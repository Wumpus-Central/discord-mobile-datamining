// _runtime/16498_prerelease.js
import _mod16484 from "metro/16484__.js";

export default (arg0, arg1) => {
  const tmp = _mod16484(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
