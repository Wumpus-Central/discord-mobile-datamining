// === Module 16299: state ===

// Module 16299 (state)
import _mod16238 from "module_16238" /* 16238 */;
import _mod16254 from "module_16254" /* 16254 */;
import _mod16263 from "module_16263" /* 16263 */;
import _mod16283 from "module_16283" /* 16283 */;
import _mod16294 from "module_16294" /* 16294 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16301 from "module_16301" /* 16301 */;

const require = globalThis.__r;

if (!_mod16300) {
  if (!_mod16254.state) {
    const tmp = _mod16301("state");
    let closure_6 = tmp;
    _mod16283[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16261")(facade, closure_6)) {
        const typeError = new _mod16238.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16294(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16261")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16261")(arg0, closure_6);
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
          if (_mod16263(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16238.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16254.state;
if (!state) {
  const _module = _mod16254;
  const weakMap = new _mod16238.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16238.TypeError("Object already initialized");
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