// _runtime/metro/15632__.js
import defaultErrorMap from "../15633_defaultErrorMap.js";
import _mod15635 from "15635__.js";
import _mod15636 from "15636__.js";
import DIRTY from "../15637_DIRTY.js";
import _mod15638 from "15638__.js";
import _mod15639 from "15639__.js";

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
  fn(_mod15638, exports);
  fn(_mod15636, exports);
  fn(_mod15639, exports);
  fn(_mod15635, exports);
} else {
  let _Object = Object;
}
