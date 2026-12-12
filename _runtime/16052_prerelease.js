// _runtime/16052_prerelease.js
import _mod16038 from "metro/16038__.js";

export default (arg0, arg1) => {
  const tmp = _mod16038(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
