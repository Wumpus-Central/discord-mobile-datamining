// === Module 15162: ? ===

// Module 15162
import defaultErrorMap from "defaultErrorMap" /* 15163 */;
import _mod15165 from "module_15165" /* 15165 */;
import _mod15166 from "module_15166" /* 15166 */;
import DIRTY from "DIRTY" /* 15167 */;
import _mod15168 from "module_15168" /* 15168 */;
import _mod15169 from "module_15169" /* 15169 */;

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
  fn(_mod15168, exports);
  fn(_mod15166, exports);
  fn(_mod15169, exports);
  fn(_mod15165, exports);
} else {
  let _Object = Object;
}