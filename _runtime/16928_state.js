// === Module 16928: state ===

// Module 16928 (state)
import _mod16867 from "module_16867" /* 16867 */;
import _mod16883 from "module_16883" /* 16883 */;
import _mod16892 from "module_16892" /* 16892 */;
import _mod16912 from "module_16912" /* 16912 */;
import _mod16923 from "module_16923" /* 16923 */;
import _mod16929 from "module_16929" /* 16929 */;
import _mod16930 from "module_16930" /* 16930 */;

const require = globalThis.__r;

if (!_mod16929) {
  if (!_mod16883.state) {
    const tmp = _mod16930("state");
    let closure_6 = tmp;
    _mod16912[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16890")(facade, closure_6)) {
        const typeError = new _mod16867.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16923(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16890")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16890")(arg0, closure_6);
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
          if (_mod16892(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16867.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16883.state;
if (!state) {
  const _module = _mod16883;
  const weakMap = new _mod16867.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16867.TypeError("Object already initialized");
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