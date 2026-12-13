// === Module 16321: ? ===

// Module 16321
import _mod16270 from "module_16270" /* 16270 */;
import text from "text" /* 16279 */;
import _mod16302 from "module_16302" /* 16302 */;
import _mod16319 from "module_16319" /* 16319 */;
import _mod16322 from "module_16322" /* 16322 */;

const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16270) {
  if (_mod16322) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16319(fn);
      const tmp2 = text(arg1);
      _mod16319(value);
      let tmp4 = value;
      if (typeof fn === "function") {
        tmp4 = value;
        if ("prototype" === tmp2) {
          tmp4 = value;
          if ("value" in value) {
            tmp4 = value;
            if (writable in value) {
              tmp4 = value;
              if (!value[writable]) {
                const tmp7 = getOwnPropertyDescriptor(fn, tmp2);
                let tmp8 = tmp7;
                if (tmp7) {
                  tmp8 = tmp7[writable];
                }
                tmp4 = value;
                if (tmp8) {
                  fn[tmp2] = value.value;
                  const obj = { configurable: configurable in value ? value[configurable] : tmp7[configurable], enumerable: enumerable in value ? value[enumerable] : tmp7[enumerable], writable: false };
                }
              }
            }
          }
        }
      }
      return defineProperty(fn, tmp2, tmp4);
    };
  }
  let defineProperty2 = defineProperty;
} else {
  defineProperty2 = function defineProperty(arg0, arg1, value) {
    _mod16319(arg0);
    const tmp2 = text(arg1);
    _mod16319(value);
    if (!_mod16302) {
      if (!("get" in value)) {
        if (!("set" in value)) {
          if ("value" in value) {
            arg0[tmp2] = value.value;
          }
          return arg0;
        }
      }
      const tmp8 = new TypeError("Accessors not supported");
      throw tmp8;
    } else {
      try {
        return defineProperty(arg0, tmp2, value);
      } catch (err) {
      }
    }
  };
}

export const f = defineProperty2;