// _runtime/16006_prerelease.js
import _mod15992 from "metro/15992__.js";

export default (arg0, arg1) => {
  const tmp = _mod15992(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
