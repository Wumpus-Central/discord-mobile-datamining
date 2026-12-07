// _runtime/11222_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "11219_OverlapRemovalRefiner.js";
import _mod11223 from "metro/11223__.js";
import _mod11224 from "metro/11224__.js";
import _mod11225 from "metro/11225__.js";
import _mod11226 from "metro/11226__.js";
import _mod11227 from "metro/11227__.js";
import _mod11228 from "metro/11228__.js";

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
fn(_mod11223);
const regExp = fn(_mod11224);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11225 = fn(_mod11225);
fn(_mod11226);
fn(_mod11227);
const _isNativeReflectConstruct = fn(_mod11228);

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
  refiners5.push(new module_11225.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11225.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
