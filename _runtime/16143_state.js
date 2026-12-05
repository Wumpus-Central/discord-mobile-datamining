// === Module 16143: state ===

// Module 16143 (state)
import _mod16082 from "module_16082" /* 16082 */;
import _mod16098 from "module_16098" /* 16098 */;
import _mod16107 from "module_16107" /* 16107 */;
import _mod16127 from "module_16127" /* 16127 */;
import _mod16138 from "module_16138" /* 16138 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16145 from "module_16145" /* 16145 */;

const require = globalThis.__r;

if (!_mod16144) {
  if (!_mod16098.state) {
    const tmp = _mod16145("state");
    let closure_6 = tmp;
    _mod16127[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16105")(facade, closure_6)) {
        const typeError = new _mod16082.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16138(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16105")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16105")(arg0, closure_6);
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
          if (_mod16107(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16082.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16098.state;
if (!state) {
  const _module = _mod16098;
  const weakMap = new _mod16082.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16082.TypeError("Object already initialized");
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