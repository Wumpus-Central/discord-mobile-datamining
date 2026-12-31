// _runtime/16654_prerelease.js
import _mod16640 from "metro/16640__.js";

export default (arg0, arg1) => {
  const tmp = _mod16640(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
