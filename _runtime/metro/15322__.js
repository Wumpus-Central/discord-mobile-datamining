// === Module 15322: ? ===

// Module 15322
import defaultErrorMap from "defaultErrorMap" /* 15323 */;
import _mod15325 from "module_15325" /* 15325 */;
import _mod15326 from "module_15326" /* 15326 */;
import DIRTY from "DIRTY" /* 15327 */;
import _mod15328 from "module_15328" /* 15328 */;
import _mod15329 from "module_15329" /* 15329 */;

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
  fn(_mod15328, exports);
  fn(_mod15326, exports);
  fn(_mod15329, exports);
  fn(_mod15325, exports);
} else {
  let _Object = Object;
}