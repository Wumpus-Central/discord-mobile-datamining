// === Module 1305: ? ===

// Module 1305
import _mod1306 from "module_1306" /* 1306 */;
import _mod1307 from "module_1307" /* 1307 */;
import _mod1309 from "module_1309" /* 1309 */;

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