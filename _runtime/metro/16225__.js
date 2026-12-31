// _runtime/metro/16225__.js
import defaultErrorMap from "../16226_defaultErrorMap.js";
import _mod16228 from "16228__.js";
import _mod16229 from "16229__.js";
import DIRTY from "../16230_DIRTY.js";
import _mod16231 from "16231__.js";
import _mod16232 from "16232__.js";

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
  fn(_mod16231, exports);
  fn(_mod16229, exports);
  fn(_mod16232, exports);
  fn(_mod16228, exports);
} else {
  let _Object = Object;
}
