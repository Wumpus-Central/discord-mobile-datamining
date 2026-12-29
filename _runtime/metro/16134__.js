// _runtime/metro/16134__.js
import defaultErrorMap from "../16135_defaultErrorMap.js";
import _mod16137 from "16137__.js";
import _mod16138 from "16138__.js";
import DIRTY from "../16139_DIRTY.js";
import _mod16140 from "16140__.js";
import _mod16141 from "16141__.js";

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
  fn(_mod16140, exports);
  fn(_mod16138, exports);
  fn(_mod16141, exports);
  fn(_mod16137, exports);
} else {
  let _Object = Object;
}
