// === Module 16199: state ===

// Module 16199 (state)
import _mod16138 from "module_16138" /* 16138 */;
import _mod16154 from "module_16154" /* 16154 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16183 from "module_16183" /* 16183 */;
import _mod16194 from "module_16194" /* 16194 */;
import _mod16200 from "module_16200" /* 16200 */;
import _mod16201 from "module_16201" /* 16201 */;

const require = globalThis.__r;

if (!_mod16200) {
  if (!_mod16154.state) {
    const tmp = _mod16201("state");
    let closure_6 = tmp;
    _mod16183[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16161")(facade, closure_6)) {
        const typeError = new _mod16138.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16194(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16161")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16161")(arg0, closure_6);
    };
    let fn6 = fn3;
  }
  const obj = {
    set: fn,
    get: fn2,
    has: fn3,
    enforce(toString) {
        if (fn6(toString)) {
          let tmp2 = fn5(toString);
        } else {
          tmp2 = fn4(toString, {});
        }
        return tmp2;
      },
    getterFor(arg0) {
        closure_0 = arg0;
        return (arg0) => {
          if (_mod16163(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16138.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16154.state;
if (!state) {
  const _module = _mod16154;
  const weakMap = new _mod16138.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16138.TypeError("Object already initialized");
    throw typeError;
  } else {
    arg1.facade = facade;
    const result = state.set(facade, arg1);
    return arg1;
  }
};
fn5 = function n(arg0) {
  return state.get(arg0) || {};
};
fn6 = function u(arg0) {
  return state.has(arg0);
};
fn3 = fn6;
fn2 = fn5;
fn = fn4;