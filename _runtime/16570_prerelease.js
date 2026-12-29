// _runtime/16570_prerelease.js
import _mod16556 from "metro/16556__.js";

export default (arg0, arg1) => {
  const tmp = _mod16556(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
