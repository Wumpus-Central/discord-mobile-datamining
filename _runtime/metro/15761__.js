// === Module 15761: ? ===

// Module 15761
import defaultErrorMap from "defaultErrorMap" /* 15762 */;
import _mod15764 from "module_15764" /* 15764 */;
import _mod15765 from "module_15765" /* 15765 */;
import DIRTY from "DIRTY" /* 15766 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15768 from "module_15768" /* 15768 */;

const self = this;
let self2 = this;
if (this) {
  self2 = self.__createBinding;
}
if (self2) {
  let fn = self;
  if (self) {
    fn = self.__exportStar;
  }
  if (!fn) {
    fn = (obj, exports) => {
      for (const key10007 in arg0) {
        let tmp6 = "default" === key10007;
        if (tmp6) {
          if (tmp6) {
            continue;
          } else {
            let tmp4 = self2(arg1, arg0, key10007);
            continue;
          }
          continue;
        } else {
          let _Object = Object;
          hasOwnProperty = Object.prototype.hasOwnProperty;
          let call = hasOwnProperty.call;
          if (typeof call === "unknown") {
            let hasOwnPropertyResult = hasOwnProperty(key10007);
          } else {
            hasOwnPropertyResult = call(arg1, key10007);
          }
        }
      }
    };
  }
  const _Object2 = Object;
  fn(defaultErrorMap, exports);
  fn(DIRTY, exports);
  fn(_mod15767, exports);
  fn(_mod15765, exports);
  fn(_mod15768, exports);
  fn(_mod15764, exports);
} else {
  let _Object = Object;
}