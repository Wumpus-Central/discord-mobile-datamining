// _runtime/16519_prerelease.js
import _mod16505 from "metro/16505__.js";

export default (arg0, arg1) => {
  const tmp = _mod16505(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
