// === Module 1329: sign ===

// Module 1329 (sign)
import _mod1330 from "module_1330" /* 1330 */;


export default function sign(arg0) {
  let tmp = arg0;
  if (!_mod1330(arg0)) {
    tmp = arg0;
    if (0 !== arg0) {
      let num2 = 1;
      if (arg0 < 0) {
        num2 = -1;
      }
      tmp = num2;
    }
  }
  return tmp;
};