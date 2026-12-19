// _runtime/metro/15936__.js
import defaultErrorMap from "../15937_defaultErrorMap.js";
import _mod15939 from "15939__.js";
import _mod15940 from "15940__.js";
import DIRTY from "../15941_DIRTY.js";
import _mod15942 from "15942__.js";
import _mod15943 from "15943__.js";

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
