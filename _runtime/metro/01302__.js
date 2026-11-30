// === Module 1302: ? ===

// Module 1302
import _mod1303 from "module_1303" /* 1303 */;
import _mod1304 from "module_1304" /* 1304 */;
import _mod1306 from "module_1306" /* 1306 */;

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