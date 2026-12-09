// === Module 11251: includeCommonConfiguration ===

// Module 11251 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11248 */;
import _mod11252 from "module_11252" /* 11252 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11254 from "module_11254" /* 11254 */;
import _mod11255 from "module_11255" /* 11255 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11257 from "module_11257" /* 11257 */;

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