// _runtime/metro/01303__.js
import _mod1304 from "01304__.js";
import _mod1305 from "01305__.js";
import _mod1307 from "01307__.js";

if (_mod1304) {
  function getProto(arg0) {
    return _mod1304(arg0);
  }
} else if (_mod1305) {
  getProto = function getProto(obj) {
    if (obj) {
      return _mod1305(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1307) {
    getProto = function getProto(arg0) {
      return _mod1307(arg0);
    };
  }
}

export default getProto;
