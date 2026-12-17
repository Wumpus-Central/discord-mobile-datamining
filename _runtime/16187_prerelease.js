// _runtime/16187_prerelease.js
import _mod16173 from "metro/16173__.js";

export default (arg0, arg1) => {
  const tmp = _mod16173(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
