// _runtime/metro/15629__.js
import defaultErrorMap from "../15630_defaultErrorMap.js";
import _mod15632 from "15632__.js";
import _mod15633 from "15633__.js";
import DIRTY from "../15634_DIRTY.js";
import _mod15635 from "15635__.js";
import _mod15636 from "15636__.js";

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
  fn(_mod15635, exports);
  fn(_mod15633, exports);
  fn(_mod15636, exports);
  fn(_mod15632, exports);
} else {
  let _Object = Object;
}
