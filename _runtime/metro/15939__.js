// === Module 15939: ? ===

// Module 15939
import defaultErrorMap from "defaultErrorMap" /* 15940 */;
import _mod15942 from "module_15942" /* 15942 */;
import _mod15943 from "module_15943" /* 15943 */;
import DIRTY from "DIRTY" /* 15944 */;
import _mod15945 from "module_15945" /* 15945 */;
import _mod15946 from "module_15946" /* 15946 */;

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
  fn(_mod15945, exports);
  fn(_mod15943, exports);
  fn(_mod15946, exports);
  fn(_mod15942, exports);
} else {
  let _Object = Object;
}