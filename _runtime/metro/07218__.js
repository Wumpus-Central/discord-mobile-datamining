// === Module 7218: ? ===

// Module 7218
import _mod7219 from "module_7219" /* 7219 */;


export default function toPrimitive(arg0, arg1) {
  if ("object" == obj.default(arg0)) {
    if (arg0) {
      let str = arg1;
      const _Symbol = Symbol;
      if (undefined !== arg0[Symbol.toPrimitive]) {
        const call = tmp4.call;
        if (!str) {
          str = "default";
        }
        const tmp5 = typeof call === "unknown" ? tmp4(str) : call(arg0, str);
        if ("object" != tmpResult.default(tmp5)) {
          return tmp5;
        } else {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
        tmpResult = _mod7219;
      } else {
        return "string" === str ? String : Number(arg0);
      }
    }
  }
  return arg0;
};