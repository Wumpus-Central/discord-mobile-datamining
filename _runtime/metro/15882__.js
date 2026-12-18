// === Module 15882: ? ===

// Module 15882
import defaultErrorMap from "defaultErrorMap" /* 15883 */;
import _mod15885 from "module_15885" /* 15885 */;
import _mod15886 from "module_15886" /* 15886 */;
import DIRTY from "DIRTY" /* 15887 */;
import _mod15888 from "module_15888" /* 15888 */;
import _mod15889 from "module_15889" /* 15889 */;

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
  fn(_mod15888, exports);
  fn(_mod15886, exports);
  fn(_mod15889, exports);
  fn(_mod15885, exports);
} else {
  let _Object = Object;
}