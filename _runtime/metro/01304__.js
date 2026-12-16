// === Module 1304: ? ===

// Module 1304
import _mod1305 from "module_1305" /* 1305 */;
import _mod1306 from "module_1306" /* 1306 */;
import _mod1308 from "module_1308" /* 1308 */;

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