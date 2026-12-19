// _runtime/11584_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "11581_OverlapRemovalRefiner.js";
import _mod11585 from "metro/11585__.js";
import _mod11586 from "metro/11586__.js";
import _mod11587 from "metro/11587__.js";
import _mod11588 from "metro/11588__.js";
import _mod11589 from "metro/11589__.js";
import _mod11590 from "metro/11590__.js";

let fn = this;
if (this) {
  fn = this.__importDefault;
}
if (!fn) {
  fn = (__esModule) => {
    if (!__esModule) {
      const obj = { default: __esModule };
      let tmp = obj;
    } else {
      tmp = __esModule;
    }
    return tmp;
  };
}
fn(_mod11585);
const regExp = fn(_mod11586);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11587 = fn(_mod11587);
fn(_mod11588);
fn(_mod11589);
const _isNativeReflectConstruct = fn(_mod11590);

export function includeCommonConfiguration(parsers) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  parsers.unshift(new _isNativeReflectConstruct.default());
  const refiners = parsers.refiners;
  const _default = new _isNativeReflectConstruct.default();
  refiners.unshift(new _isNativeReflectConstruct.default());
  const refiners1 = parsers.refiners;
  const _default1 = new _isNativeReflectConstruct.default();
  refiners1.unshift(new regExp.default());
  const refiners2 = parsers.refiners;
  const _default2 = new regExp.default();
  refiners2.unshift(new OverlapRemovalRefiner.default());
  const refiners3 = parsers.refiners;
  const _default3 = new OverlapRemovalRefiner.default();
  refiners3.push(new regExp.default());
  const refiners4 = parsers.refiners;
  const _default4 = new regExp.default();
  refiners4.push(new OverlapRemovalRefiner.default());
  const refiners5 = parsers.refiners;
  const _default5 = new OverlapRemovalRefiner.default();
  refiners5.push(new module_11587.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11587.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
