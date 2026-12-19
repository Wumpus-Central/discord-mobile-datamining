// _runtime/16367_prerelease.js
import _mod16353 from "metro/16353__.js";

export default (arg0, arg1) => {
  const tmp = _mod16353(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
