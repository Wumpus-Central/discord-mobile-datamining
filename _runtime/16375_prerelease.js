// _runtime/16375_prerelease.js
import _mod16361 from "metro/16361__.js";

export default (arg0, arg1) => {
  const tmp = _mod16361(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
