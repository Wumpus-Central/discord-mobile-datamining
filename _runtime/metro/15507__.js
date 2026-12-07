// === Module 15507: ? ===

// Module 15507
import defaultErrorMap from "defaultErrorMap" /* 15508 */;
import _mod15510 from "module_15510" /* 15510 */;
import _mod15511 from "module_15511" /* 15511 */;
import DIRTY from "DIRTY" /* 15512 */;
import _mod15513 from "module_15513" /* 15513 */;
import _mod15514 from "module_15514" /* 15514 */;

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
  fn(_mod15513, exports);
  fn(_mod15511, exports);
  fn(_mod15514, exports);
  fn(_mod15510, exports);
} else {
  let _Object = Object;
}