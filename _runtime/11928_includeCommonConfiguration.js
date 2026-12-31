// === Module 11928: includeCommonConfiguration ===

// Module 11928 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11925 */;
import _mod11929 from "module_11929" /* 11929 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod11931 from "module_11931" /* 11931 */;
import _mod11932 from "module_11932" /* 11932 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod11934 from "module_11934" /* 11934 */;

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
fn(_mod11929);
const regExp = fn(_mod11930);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11931 = fn(_mod11931);
fn(_mod11932);
fn(_mod11933);
const _isNativeReflectConstruct = fn(_mod11934);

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
  refiners5.push(new module_11931.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11931.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}