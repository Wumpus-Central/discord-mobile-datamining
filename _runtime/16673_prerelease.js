// _runtime/16673_prerelease.js
import _mod16659 from "metro/16659__.js";

export default (arg0, arg1) => {
  const tmp = _mod16659(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
