// _runtime/16146_prerelease.js
import _mod16132 from "metro/16132__.js";

export default (arg0, arg1) => {
  const tmp = _mod16132(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
