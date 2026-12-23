// _runtime/metro/16063__.js
import defaultErrorMap from "../16064_defaultErrorMap.js";
import _mod16066 from "16066__.js";
import _mod16067 from "16067__.js";
import DIRTY from "../16068_DIRTY.js";
import _mod16069 from "16069__.js";
import _mod16070 from "16070__.js";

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
  fn(_mod16069, exports);
  fn(_mod16067, exports);
  fn(_mod16070, exports);
  fn(_mod16066, exports);
} else {
  let _Object = Object;
}
