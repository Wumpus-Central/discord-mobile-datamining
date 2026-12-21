// === Module 11627: includeCommonConfiguration ===

// Module 11627 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11624 */;
import _mod11628 from "module_11628" /* 11628 */;
import _mod11629 from "module_11629" /* 11629 */;
import _mod11630 from "module_11630" /* 11630 */;
import _mod11631 from "module_11631" /* 11631 */;
import _mod11632 from "module_11632" /* 11632 */;
import _mod11633 from "module_11633" /* 11633 */;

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
fn(_mod11628);
const regExp = fn(_mod11629);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11630 = fn(_mod11630);
fn(_mod11631);
fn(_mod11632);
const _isNativeReflectConstruct = fn(_mod11633);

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
  refiners5.push(new module_11630.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11630.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}