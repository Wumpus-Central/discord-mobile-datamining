// === Module 11067: includeCommonConfiguration ===

// Module 11067 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11064 */;
import _mod11068 from "module_11068" /* 11068 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11070 from "module_11070" /* 11070 */;
import _mod11071 from "module_11071" /* 11071 */;
import _mod11072 from "module_11072" /* 11072 */;
import _mod11073 from "module_11073" /* 11073 */;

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
fn(_mod11068);
const regExp = fn(_mod11069);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11070 = fn(_mod11070);
fn(_mod11071);
fn(_mod11072);
const _isNativeReflectConstruct = fn(_mod11073);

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
  refiners5.push(new module_11070.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11070.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}