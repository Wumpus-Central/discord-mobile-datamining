// === Module 11939: includeCommonConfiguration ===

// Module 11939 (includeCommonConfiguration)
import OverlapRemovalRefiner2 from "OverlapRemovalRefiner" /* 11936 */;
import _mod11940 from "module_11940" /* 11940 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod11942 from "module_11942" /* 11942 */;
import _mod11943 from "module_11943" /* 11943 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod11945 from "module_11945" /* 11945 */;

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
fn(_mod11940);
const regExp = fn(_mod11941);
const OverlapRemovalRefiner = fn(OverlapRemovalRefiner2);
const module_11942 = fn(_mod11942);
fn(_mod11943);
fn(_mod11944);
const _isNativeReflectConstruct = fn(_mod11945);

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
  refiners5.push(new module_11942.default());
  const refiners6 = parsers.refiners;
  const _default6 = new module_11942.default();
  refiners6.push(new _isNativeReflectConstruct.default(flag));
  return parsers;
}