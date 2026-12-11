// === Module 15607: ? ===

// Module 15607
import defaultErrorMap from "defaultErrorMap" /* 15608 */;
import _mod15610 from "module_15610" /* 15610 */;
import _mod15611 from "module_15611" /* 15611 */;
import DIRTY from "DIRTY" /* 15612 */;
import _mod15613 from "module_15613" /* 15613 */;
import _mod15614 from "module_15614" /* 15614 */;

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
  fn(_mod15613, exports);
  fn(_mod15611, exports);
  fn(_mod15614, exports);
  fn(_mod15610, exports);
} else {
  let _Object = Object;
}