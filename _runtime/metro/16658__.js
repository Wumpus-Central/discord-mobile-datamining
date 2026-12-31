// _runtime/metro/16658__.js
import _mod16641 from "16641__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16641(arg0, arg2);
  const tmp = new _mod16641(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
