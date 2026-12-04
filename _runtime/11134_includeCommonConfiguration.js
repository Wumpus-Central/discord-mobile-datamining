// === Module 11134: includeCommonConfiguration ===

// Module 11134 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11131 */;
import _mod11135 from "module_11135" /* 11135 */;
import _mod11136 from "module_11136" /* 11136 */;
import _mod11137 from "module_11137" /* 11137 */;
import _mod11138 from "module_11138" /* 11138 */;
import _mod11139 from "module_11139" /* 11139 */;
import _mod11140 from "module_11140" /* 11140 */;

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
fn(_mod11135);
const regExp = fn(_mod11136);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11137 = fn(_mod11137);
fn(_mod11138);
fn(_mod11139);
const _isNativeReflectConstruct = fn(_mod11140);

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
  refiners5.push(new module_11137.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11137.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}