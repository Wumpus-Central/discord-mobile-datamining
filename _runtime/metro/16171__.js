// _runtime/metro/16171__.js
import _mod16164 from "16164__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16164(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
