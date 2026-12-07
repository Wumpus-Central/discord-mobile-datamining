// === Module 11222: includeCommonConfiguration ===

// Module 11222 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11219 */;
import _mod11223 from "module_11223" /* 11223 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11225 from "module_11225" /* 11225 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11228 from "module_11228" /* 11228 */;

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