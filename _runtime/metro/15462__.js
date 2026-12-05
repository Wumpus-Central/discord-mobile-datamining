// _runtime/metro/15462__.js
import defaultErrorMap from "../15463_defaultErrorMap.js";
import _mod15465 from "15465__.js";
import _mod15466 from "15466__.js";
import DIRTY from "../15467_DIRTY.js";
import _mod15468 from "15468__.js";
import _mod15469 from "15469__.js";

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
  fn(_mod15468, exports);
  fn(_mod15466, exports);
  fn(_mod15469, exports);
  fn(_mod15465, exports);
} else {
  let _Object = Object;
}
