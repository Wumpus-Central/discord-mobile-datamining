// === Module 16061: ? ===

// Module 16061
import defaultErrorMap from "defaultErrorMap" /* 16062 */;
import _mod16064 from "module_16064" /* 16064 */;
import _mod16065 from "module_16065" /* 16065 */;
import DIRTY from "DIRTY" /* 16066 */;
import _mod16067 from "module_16067" /* 16067 */;
import _mod16068 from "module_16068" /* 16068 */;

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
  fn(_mod16067, exports);
  fn(_mod16065, exports);
  fn(_mod16068, exports);
  fn(_mod16064, exports);
} else {
  let _Object = Object;
}