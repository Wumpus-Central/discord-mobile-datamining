// _runtime/metro/01302__.js
import _mod1303 from "01303__.js";
import _mod1304 from "01304__.js";
import _mod1306 from "01306__.js";

if (_mod1303) {
  function getProto(arg0) {
    return _mod1303(arg0);
  }
} else if (_mod1304) {
  getProto = function getProto(obj) {
    if (obj) {
      return _mod1304(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1306) {
    getProto = function getProto(arg0) {
      return _mod1306(arg0);
    };
  }
}

export default getProto;
