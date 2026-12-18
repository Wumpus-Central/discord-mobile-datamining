// _runtime/metro/15882__.js
import defaultErrorMap from "../15883_defaultErrorMap.js";
import _mod15885 from "15885__.js";
import _mod15886 from "15886__.js";
import DIRTY from "../15887_DIRTY.js";
import _mod15888 from "15888__.js";
import _mod15889 from "15889__.js";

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
  fn(_mod15888, exports);
  fn(_mod15886, exports);
  fn(_mod15889, exports);
  fn(_mod15885, exports);
} else {
  let _Object = Object;
}
