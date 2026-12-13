// _runtime/16053_prerelease.js
import _mod16039 from "metro/16039__.js";

export default (arg0, arg1) => {
  const tmp = _mod16039(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
