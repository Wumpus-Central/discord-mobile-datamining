// _runtime/metro/16637__.js
import _mod16620 from "16620__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16620(arg0, arg2);
  const tmp = new _mod16620(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
