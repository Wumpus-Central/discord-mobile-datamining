// _runtime/metro/16075__.js
import defaultErrorMap from "../16076_defaultErrorMap.js";
import _mod16078 from "16078__.js";
import _mod16079 from "16079__.js";
import DIRTY from "../16080_DIRTY.js";
import _mod16081 from "16081__.js";
import _mod16082 from "16082__.js";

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
  fn(_mod16081, exports);
  fn(_mod16079, exports);
  fn(_mod16082, exports);
  fn(_mod16078, exports);
} else {
  let _Object = Object;
}
