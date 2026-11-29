// _runtime/10917_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "10914_OverlapRemovalRefiner.js";
import _mod10918 from "metro/10918__.js";
import _mod10919 from "metro/10919__.js";
import _mod10920 from "metro/10920__.js";
import _mod10921 from "metro/10921__.js";
import _mod10922 from "metro/10922__.js";
import _mod10923 from "metro/10923__.js";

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
fn(_mod10918);
const regExp = fn(_mod10919);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_10920 = fn(_mod10920);
fn(_mod10921);
fn(_mod10922);
const _isNativeReflectConstruct = fn(_mod10923);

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
  refiners5.push(new module_10920.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_10920.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
