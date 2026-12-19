// === Module 16641: state ===

// Module 16641 (state)
import _mod16580 from "module_16580" /* 16580 */;
import _mod16596 from "module_16596" /* 16596 */;
import _mod16605 from "module_16605" /* 16605 */;
import _mod16625 from "module_16625" /* 16625 */;
import _mod16636 from "module_16636" /* 16636 */;
import _mod16642 from "module_16642" /* 16642 */;
import _mod16643 from "module_16643" /* 16643 */;

const require = globalThis.__r;

if (!_mod16642) {
  if (!_mod16596.state) {
    const tmp = _mod16643("state");
    let closure_6 = tmp;
    _mod16625[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16603")(facade, closure_6)) {
        const typeError = new _mod16580.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16636(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16603")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16603")(arg0, closure_6);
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
          if (_mod16605(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16580.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16596.state;
if (!state) {
  const _module = _mod16596;
  const weakMap = new _mod16580.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16580.TypeError("Object already initialized");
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