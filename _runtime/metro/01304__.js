// _runtime/metro/01304__.js
import _mod1305 from "01305__.js";
import _mod1306 from "01306__.js";
import _mod1308 from "01308__.js";

if (_mod1305) {
  function getProto(arg0) {
    return _mod1305(arg0);
  }
} else if (_mod1306) {
  getProto = function getProto(obj) {
    if (obj) {
      return _mod1306(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1308) {
    getProto = function getProto(arg0) {
      return _mod1308(arg0);
    };
  }
}

export default getProto;
