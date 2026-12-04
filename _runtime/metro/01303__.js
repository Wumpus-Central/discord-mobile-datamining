// === Module 1303: ? ===

// Module 1303
import _mod1304 from "module_1304" /* 1304 */;
import _mod1305 from "module_1305" /* 1305 */;
import _mod1307 from "module_1307" /* 1307 */;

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