// _runtime/metro/15274__.js
import defaultErrorMap from "../15275_defaultErrorMap.js";
import _mod15277 from "15277__.js";
import _mod15278 from "15278__.js";
import DIRTY from "../15279_DIRTY.js";
import _mod15280 from "15280__.js";
import _mod15281 from "15281__.js";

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
  fn(_mod15280, exports);
  fn(_mod15278, exports);
  fn(_mod15281, exports);
  fn(_mod15277, exports);
} else {
  let _Object = Object;
}
