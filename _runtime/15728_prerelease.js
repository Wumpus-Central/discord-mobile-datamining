// _runtime/15728_prerelease.js
import _mod15714 from "metro/15714__.js";

export default (arg0, arg1) => {
  const tmp = _mod15714(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
