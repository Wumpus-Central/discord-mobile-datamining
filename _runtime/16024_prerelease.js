// _runtime/16024_prerelease.js
import _mod16010 from "metro/16010__.js";

export default (arg0, arg1) => {
  const tmp = _mod16010(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
