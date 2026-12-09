// _runtime/16239_state.js
import _mod16178 from "metro/16178__.js";
import _mod16194 from "metro/16194__.js";
import _mod16203 from "metro/16203__.js";
import _mod16223 from "metro/16223__.js";
import _mod16234 from "metro/16234__.js";
import _mod16240 from "metro/16240__.js";
import _mod16241 from "metro/16241__.js";

const require = globalThis.__r;

if (!_mod16240) {
  if (!_mod16194.state) {
    const tmp = _mod16241("state");
    let closure_6 = tmp;
    _mod16223[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("metro/16201__.js")(facade, closure_6)) {
        const typeError = new _mod16178.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16234(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("metro/16201__.js")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("metro/16201__.js")(arg0, closure_6);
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
        if (_mod16203(arg0)) {
          const tmp4 = fn5(arg0);
          if (tmp4.type === closure_0) {
            return tmp4;
          }
        }
        const typeError = new _mod16178.TypeError("Incompatible receiver, " + closure_0 + " required");
        throw typeError;
      };
    },
  };
  module.exports = obj;
}
let state = _mod16194.state;
if (!state) {
  const _module = _mod16194;
  const weakMap = new _mod16178.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16178.TypeError("Object already initialized");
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
