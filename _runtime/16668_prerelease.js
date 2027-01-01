// _runtime/16668_prerelease.js
import _mod16654 from "metro/16654__.js";

export default (arg0, arg1) => {
  const tmp = _mod16654(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
