// _runtime/16132_prerelease.js
import _mod16118 from "metro/16118__.js";

export default (arg0, arg1) => {
  const tmp = _mod16118(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
