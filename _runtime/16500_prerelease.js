// _runtime/16500_prerelease.js
import _mod16486 from "metro/16486__.js";

export default (arg0, arg1) => {
  const tmp = _mod16486(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
