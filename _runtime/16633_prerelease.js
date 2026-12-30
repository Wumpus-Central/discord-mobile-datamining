// _runtime/16633_prerelease.js
import _mod16619 from "metro/16619__.js";

export default (arg0, arg1) => {
  const tmp = _mod16619(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
