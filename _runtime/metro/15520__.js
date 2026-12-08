// _runtime/metro/15520__.js
import defaultErrorMap from "../15521_defaultErrorMap.js";
import _mod15523 from "15523__.js";
import _mod15524 from "15524__.js";
import DIRTY from "../15525_DIRTY.js";
import _mod15526 from "15526__.js";
import _mod15527 from "15527__.js";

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
  fn(_mod15526, exports);
  fn(_mod15524, exports);
  fn(_mod15527, exports);
  fn(_mod15523, exports);
} else {
  let _Object = Object;
}
