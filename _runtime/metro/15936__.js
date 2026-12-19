// === Module 15936: ? ===

// Module 15936
import defaultErrorMap from "defaultErrorMap" /* 15937 */;
import _mod15939 from "module_15939" /* 15939 */;
import _mod15940 from "module_15940" /* 15940 */;
import DIRTY from "DIRTY" /* 15941 */;
import _mod15942 from "module_15942" /* 15942 */;
import _mod15943 from "module_15943" /* 15943 */;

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
  fn(_mod15942, exports);
  fn(_mod15940, exports);
  fn(_mod15943, exports);
  fn(_mod15939, exports);
} else {
  let _Object = Object;
}