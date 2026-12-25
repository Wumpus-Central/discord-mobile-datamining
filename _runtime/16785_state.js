// === Module 16785: state ===

// Module 16785 (state)
import _mod16724 from "module_16724" /* 16724 */;
import _mod16740 from "module_16740" /* 16740 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16769 from "module_16769" /* 16769 */;
import _mod16780 from "module_16780" /* 16780 */;
import _mod16786 from "module_16786" /* 16786 */;
import _mod16787 from "module_16787" /* 16787 */;

const require = globalThis.__r;

if (!_mod16786) {
  if (!_mod16740.state) {
    const tmp = _mod16787("state");
    let closure_6 = tmp;
    _mod16769[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16747")(facade, closure_6)) {
        const typeError = new _mod16724.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16780(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16747")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16747")(arg0, closure_6);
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
          if (_mod16749(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16724.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16740.state;
if (!state) {
  const _module = _mod16740;
  const weakMap = new _mod16724.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16724.TypeError("Object already initialized");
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