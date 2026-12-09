// === Module 15546: ? ===

// Module 15546
import defaultErrorMap from "defaultErrorMap" /* 15547 */;
import _mod15549 from "module_15549" /* 15549 */;
import _mod15550 from "module_15550" /* 15550 */;
import DIRTY from "DIRTY" /* 15551 */;
import _mod15552 from "module_15552" /* 15552 */;
import _mod15553 from "module_15553" /* 15553 */;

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
  fn(_mod15552, exports);
  fn(_mod15550, exports);
  fn(_mod15553, exports);
  fn(_mod15549, exports);
} else {
  let _Object = Object;
}