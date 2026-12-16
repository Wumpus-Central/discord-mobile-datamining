// === Module 16420: state ===

// Module 16420 (state)
import _mod16359 from "module_16359" /* 16359 */;
import _mod16375 from "module_16375" /* 16375 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16415 from "module_16415" /* 16415 */;
import _mod16421 from "module_16421" /* 16421 */;
import _mod16422 from "module_16422" /* 16422 */;

const require = globalThis.__r;

if (!_mod16421) {
  if (!_mod16375.state) {
    const tmp = _mod16422("state");
    let closure_6 = tmp;
    _mod16404[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16382")(facade, closure_6)) {
        const typeError = new _mod16359.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16415(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16382")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16382")(arg0, closure_6);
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
          if (_mod16384(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16359.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16375.state;
if (!state) {
  const _module = _mod16375;
  const weakMap = new _mod16359.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16359.TypeError("Object already initialized");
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