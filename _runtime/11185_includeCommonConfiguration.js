// _runtime/11185_includeCommonConfiguration.js
import OverlapRemovalRefiner2 from "11182_OverlapRemovalRefiner.js";
import _mod11186 from "metro/11186__.js";
import _mod11187 from "metro/11187__.js";
import _mod11188 from "metro/11188__.js";
import _mod11189 from "metro/11189__.js";
import _mod11190 from "metro/11190__.js";
import _mod11191 from "metro/11191__.js";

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
fn(_mod11186);
const regExp = fn(_mod11187);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11188 = fn(_mod11188);
fn(_mod11189);
fn(_mod11190);
const _isNativeReflectConstruct = fn(_mod11191);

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
  refiners5.push(new module_11188.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11188.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}
