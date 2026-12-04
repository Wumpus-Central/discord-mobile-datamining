// _runtime/15797_prerelease.js
import _mod15783 from "metro/15783__.js";

export default (arg0, arg1) => {
  const tmp = _mod15783(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
