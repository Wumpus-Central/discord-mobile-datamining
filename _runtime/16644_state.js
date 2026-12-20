// === Module 16644: state ===

// Module 16644 (state)
import _mod16583 from "module_16583" /* 16583 */;
import _mod16599 from "module_16599" /* 16599 */;
import _mod16608 from "module_16608" /* 16608 */;
import _mod16628 from "module_16628" /* 16628 */;
import _mod16639 from "module_16639" /* 16639 */;
import _mod16645 from "module_16645" /* 16645 */;
import _mod16646 from "module_16646" /* 16646 */;

const require = globalThis.__r;

if (!_mod16645) {
  if (!_mod16599.state) {
    const tmp = _mod16646("state");
    let closure_6 = tmp;
    _mod16628[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16606")(facade, closure_6)) {
        const typeError = new _mod16583.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16639(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16606")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16606")(arg0, closure_6);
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
          if (_mod16608(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16583.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16599.state;
if (!state) {
  const _module = _mod16599;
  const weakMap = new _mod16583.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16583.TypeError("Object already initialized");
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