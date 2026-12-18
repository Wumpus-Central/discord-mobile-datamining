// _runtime/16310_prerelease.js
import _mod16296 from "metro/16296__.js";

export default (arg0, arg1) => {
  const tmp = _mod16296(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
