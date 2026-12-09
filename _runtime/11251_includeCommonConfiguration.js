// _runtime/11251_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "11248_OverlapRemovalRefiner.js";
import _mod11252 from "metro/11252__.js";
import _mod11253 from "metro/11253__.js";
import _mod11254 from "metro/11254__.js";
import _mod11255 from "metro/11255__.js";
import _mod11256 from "metro/11256__.js";
import _mod11257 from "metro/11257__.js";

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
fn(_mod11252);
const regExp = fn(_mod11253);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11254 = fn(_mod11254);
fn(_mod11255);
fn(_mod11256);
const _isNativeReflectConstruct = fn(_mod11257);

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
  refiners5.push(new module_11254.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11254.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
