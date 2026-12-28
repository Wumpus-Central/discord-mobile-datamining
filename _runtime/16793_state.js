// === Module 16793: state ===

// Module 16793 (state)
import _mod16732 from "module_16732" /* 16732 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16777 from "module_16777" /* 16777 */;
import _mod16788 from "module_16788" /* 16788 */;
import _mod16794 from "module_16794" /* 16794 */;
import _mod16795 from "module_16795" /* 16795 */;

const require = globalThis.__r;

if (!_mod16794) {
  if (!_mod16748.state) {
    const tmp = _mod16795("state");
    let closure_6 = tmp;
    _mod16777[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16755")(facade, closure_6)) {
        const typeError = new _mod16732.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16788(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16755")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16755")(arg0, closure_6);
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
          if (_mod16757(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16732.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16748.state;
if (!state) {
  const _module = _mod16748;
  const weakMap = new _mod16732.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16732.TypeError("Object already initialized");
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