// === Module 16082: ? ===

// Module 16082
import defaultErrorMap from "defaultErrorMap" /* 16083 */;
import _mod16085 from "module_16085" /* 16085 */;
import _mod16086 from "module_16086" /* 16086 */;
import DIRTY from "DIRTY" /* 16087 */;
import _mod16088 from "module_16088" /* 16088 */;
import _mod16089 from "module_16089" /* 16089 */;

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
  fn(_mod16088, exports);
  fn(_mod16086, exports);
  fn(_mod16089, exports);
  fn(_mod16085, exports);
} else {
  let _Object = Object;
}