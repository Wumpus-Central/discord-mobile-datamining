// === Module 11321: includeCommonConfiguration ===

// Module 11321 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11318 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11323 from "module_11323" /* 11323 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;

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
fn(_mod11322);
const regExp = fn(_mod11323);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11324 = fn(_mod11324);
fn(_mod11325);
fn(_mod11326);
const _isNativeReflectConstruct = fn(_mod11327);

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
  refiners5.push(new module_11324.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11324.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}