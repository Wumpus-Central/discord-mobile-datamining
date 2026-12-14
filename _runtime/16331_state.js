// === Module 16331: state ===

// Module 16331 (state)
import _mod16270 from "module_16270" /* 16270 */;
import _mod16286 from "module_16286" /* 16286 */;
import _mod16295 from "module_16295" /* 16295 */;
import _mod16315 from "module_16315" /* 16315 */;
import _mod16326 from "module_16326" /* 16326 */;
import _mod16332 from "module_16332" /* 16332 */;
import _mod16333 from "module_16333" /* 16333 */;

const require = globalThis.__r;

if (!_mod16332) {
  if (!_mod16286.state) {
    const tmp = _mod16333("state");
    let closure_6 = tmp;
    _mod16315[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16293")(facade, closure_6)) {
        const typeError = new _mod16270.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16326(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16293")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16293")(arg0, closure_6);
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
          if (_mod16295(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16270.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16286.state;
if (!state) {
  const _module = _mod16286;
  const weakMap = new _mod16270.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16270.TypeError("Object already initialized");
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