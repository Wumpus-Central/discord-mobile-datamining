// === Module 8106: ? ===

// Module 8106
import _possibleConstructorReturnDefault from "_possibleConstructorReturn" /* 93 */;
import _modDef8107 from "module_8107" /* 8107 */;
import _modDef8109 from "module_8109" /* 8109 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;
import _getPrototypeOf from "_getPrototypeOf" /* 95 */;
import _inherits from "_inherits" /* 98 */;
import noop from "module_19" /* 19 */;

const FeBlend = fn;
function _isNativeReflectConstruct() {
  try {
    const _Boolean = Boolean;
    const call = valueOf.call;
    const _Reflect = Reflect;
    const _Boolean2 = Boolean;
    if (typeof call === "unknown") {
      let callResult = valueOf();
    } else {
      callResult = call(constructResult);
    }
    closure_0 = !callResult;
    _isNativeReflectConstruct = function _isNativeReflectConstruct() {
      return closure_0;
    };
    return _isNativeReflectConstruct();
  } catch (err) {
  }
}
_possibleConstructorReturnDefault;
const jsx = fn(21).jsx;
class FeBlend {
  constructor() {
    self = this;
    tmp = closure_3(this, FeBlend);
    tmp2 = hasOwnProperty;
    obj = hasOwnProperty(FeBlend);
    tmp3 = closure_4;
    if (metroImportDefault()) {
      tmp7 = globalThis;
      _Reflect = Reflect;
      tmp8 = arguments;
      constructResult = Reflect.construct(obj, arguments, tmp2(self).constructor);
    } else {
      tmp4 = arguments;
      tmp5 = arguments;
      constructResult = obj(...arguments);
    }
    return tmp3(self, constructResult);
  }
}
_inherits(FeBlend, _modDef8109);
const entry = {
  key: "render",
  value: function render() {
    const self = this;
    const obj = {
      ref(arg0) {
        return self.refMethod(arg0);
      }
    };
    const merged = Object.assign(FeBlend(8108).extractFilter(this.props));
    const obj2 = FeBlend(8108);
    const merged1 = Object.assign(FeBlend(8108).extractIn(this.props));
    const obj3 = FeBlend(8108);
    const merged2 = Object.assign(FeBlend(8108).extractFeBlend(this.props));
    return <tmp ref={function ref(arg0) {
      return self.refMethod(arg0);
    }} />;
  }
};
const items = [entry];
const importDefaultResultResult = _createClass(FeBlend, items);
importDefaultResultResult.displayName = "FeBlend";
let obj = {};
let merged = Object.assign(importDefaultResultResult.defaultPrimitiveProps);
obj.mode = "normal";
importDefaultResultResult.defaultProps = obj;

export default importDefaultResultResult;