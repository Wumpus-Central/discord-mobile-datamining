// _runtime/15924_prerelease.js
import _mod15910 from "metro/15910__.js";

export default (arg0, arg1) => {
  const tmp = _mod15910(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
