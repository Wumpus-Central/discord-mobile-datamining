// === Module 11950: includeCommonConfiguration ===

// Module 11950 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11947 */;
import _mod11951 from "module_11951" /* 11951 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod11953 from "module_11953" /* 11953 */;
import _mod11954 from "module_11954" /* 11954 */;
import _mod11955 from "module_11955" /* 11955 */;
import _mod11956 from "module_11956" /* 11956 */;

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
fn(_mod11951);
const regExp = fn(_mod11952);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11953 = fn(_mod11953);
fn(_mod11954);
fn(_mod11955);
const _isNativeReflectConstruct = fn(_mod11956);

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
  refiners5.push(new module_11953.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11953.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}