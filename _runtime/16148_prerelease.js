// _runtime/16148_prerelease.js
import _mod16134 from "metro/16134__.js";

export default (arg0, arg1) => {
  const tmp = _mod16134(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
