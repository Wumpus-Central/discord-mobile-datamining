// _runtime/15964_prerelease.js
import _mod15950 from "metro/15950__.js";

export default (arg0, arg1) => {
  const tmp = _mod15950(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
