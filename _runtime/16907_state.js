// _runtime/16907_state.js
import _mod16846 from "metro/16846__.js";
import _mod16862 from "metro/16862__.js";
import _mod16871 from "metro/16871__.js";
import _mod16891 from "metro/16891__.js";
import _mod16902 from "metro/16902__.js";
import _mod16908 from "metro/16908__.js";
import _mod16909 from "metro/16909__.js";

const require = globalThis.__r;

if (!_mod16908) {
  if (!_mod16862.state) {
    const tmp = _mod16909("state");
    let closure_6 = tmp;
    _mod16891[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("metro/16869__.js")(facade, closure_6)) {
        const typeError = new _mod16846.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16902(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("metro/16869__.js")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("metro/16869__.js")(arg0, closure_6);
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
        if (_mod16871(arg0)) {
          const tmp4 = fn5(arg0);
          if (tmp4.type === closure_0) {
            return tmp4;
          }
        }
        const typeError = new _mod16846.TypeError("Incompatible receiver, " + closure_0 + " required");
        throw typeError;
      };
    },
  };
  module.exports = obj;
}
let state = _mod16862.state;
if (!state) {
  const _module = _mod16862;
  const weakMap = new _mod16846.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16846.TypeError("Object already initialized");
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
