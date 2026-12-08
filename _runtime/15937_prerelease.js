// _runtime/15937_prerelease.js
import _mod15923 from "metro/15923__.js";

export default (arg0, arg1) => {
  const tmp = _mod15923(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
