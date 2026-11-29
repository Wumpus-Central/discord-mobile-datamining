// _runtime/15525_prerelease.js
import _mod15511 from "metro/15511__.js";

export default (arg0, arg1) => {
  const tmp = _mod15511(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
