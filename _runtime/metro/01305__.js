// _runtime/metro/01305__.js
import _mod1306 from "01306__.js";
import _mod1307 from "01307__.js";
import _mod1309 from "01309__.js";

if (_mod1306) {
  function getProto(arg0) {
    return _mod1306(arg0);
  }
} else if (_mod1307) {
  getProto = function getProto(obj) {
    if (obj) {
      return _mod1307(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1309) {
    getProto = function getProto(arg0) {
      return _mod1309(arg0);
    };
  }
}

export default getProto;
