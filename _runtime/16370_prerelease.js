// _runtime/16370_prerelease.js
import _mod16356 from "metro/16356__.js";

export default (arg0, arg1) => {
  const tmp = _mod16356(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
