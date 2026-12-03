// === Module 16003: state ===

// Module 16003 (state)
import _mod15942 from "module_15942" /* 15942 */;
import _mod15958 from "module_15958" /* 15958 */;
import _mod15967 from "module_15967" /* 15967 */;
import _mod15987 from "module_15987" /* 15987 */;
import _mod15998 from "module_15998" /* 15998 */;
import _mod16004 from "module_16004" /* 16004 */;
import _mod16005 from "module_16005" /* 16005 */;

const require = globalThis.__r;

if (!_mod16004) {
  if (!_mod15958.state) {
    const tmp = _mod16005("state");
    let closure_6 = tmp;
    _mod15987[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_15965")(facade, closure_6)) {
        const typeError = new _mod15942.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod15998(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_15965")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_15965")(arg0, closure_6);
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
          if (_mod15967(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod15942.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod15958.state;
if (!state) {
  const _module = _mod15958;
  const weakMap = new _mod15942.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod15942.TypeError("Object already initialized");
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