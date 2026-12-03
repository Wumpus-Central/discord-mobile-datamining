// === Module 15274: ? ===

// Module 15274
import defaultErrorMap from "defaultErrorMap" /* 15275 */;
import _mod15277 from "module_15277" /* 15277 */;
import _mod15278 from "module_15278" /* 15278 */;
import DIRTY from "DIRTY" /* 15279 */;
import _mod15280 from "module_15280" /* 15280 */;
import _mod15281 from "module_15281" /* 15281 */;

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
  fn(_mod15280, exports);
  fn(_mod15278, exports);
  fn(_mod15281, exports);
  fn(_mod15277, exports);
} else {
  let _Object = Object;
}