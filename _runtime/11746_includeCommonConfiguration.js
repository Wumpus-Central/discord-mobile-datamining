// _runtime/11746_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "11743_OverlapRemovalRefiner.js";
import _mod11747 from "metro/11747__.js";
import _mod11748 from "metro/11748__.js";
import _mod11749 from "metro/11749__.js";
import _mod11750 from "metro/11750__.js";
import _mod11751 from "metro/11751__.js";
import _mod11752 from "metro/11752__.js";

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
fn(_mod11747);
const regExp = fn(_mod11748);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11749 = fn(_mod11749);
fn(_mod11750);
fn(_mod11751);
const _isNativeReflectConstruct = fn(_mod11752);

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
  refiners5.push(new module_11749.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11749.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
