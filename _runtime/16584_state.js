// _runtime/16584_state.js
import _mod16523 from "metro/16523__.js";
import _mod16539 from "metro/16539__.js";
import _mod16548 from "metro/16548__.js";
import _mod16568 from "metro/16568__.js";
import _mod16579 from "metro/16579__.js";
import _mod16585 from "metro/16585__.js";
import _mod16586 from "metro/16586__.js";

const require = globalThis.__r;

if (!_mod16585) {
  if (!_mod16539.state) {
    const tmp = _mod16586("state");
    let closure_6 = tmp;
    _mod16568[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("metro/16546__.js")(facade, closure_6)) {
        const typeError = new _mod16523.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16579(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("metro/16546__.js")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("metro/16546__.js")(arg0, closure_6);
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
        if (_mod16548(arg0)) {
          const tmp4 = fn5(arg0);
          if (tmp4.type === closure_0) {
            return tmp4;
          }
        }
        const typeError = new _mod16523.TypeError("Incompatible receiver, " + closure_0 + " required");
        throw typeError;
      };
    },
  };
  module.exports = obj;
}
let state = _mod16539.state;
if (!state) {
  const _module = _mod16539;
  const weakMap = new _mod16523.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16523.TypeError("Object already initialized");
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
