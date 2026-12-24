// _runtime/16510_prerelease.js
import _mod16496 from "metro/16496__.js";

export default (arg0, arg1) => {
  const tmp = _mod16496(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
