// _runtime/metro/15910__.js
import _mod15911 from "15911__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod15911) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15911(arg0, arg1);
      return tmp8;
    } catch (tmp10) {
      if (tmp) {
        throw tmp10;
      } else {
        return null;
      }
    }
  }
};
