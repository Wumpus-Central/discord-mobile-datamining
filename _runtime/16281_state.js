// === Module 16281: state ===

// Module 16281 (state)
import _mod16220 from "module_16220" /* 16220 */;
import _mod16236 from "module_16236" /* 16236 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16265 from "module_16265" /* 16265 */;
import _mod16276 from "module_16276" /* 16276 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16283 from "module_16283" /* 16283 */;

const require = globalThis.__r;

if (!_mod16282) {
  if (!_mod16236.state) {
    const tmp = _mod16283("state");
    let closure_6 = tmp;
    _mod16265[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16243")(facade, closure_6)) {
        const typeError = new _mod16220.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16276(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16243")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16243")(arg0, closure_6);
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
          if (_mod16245(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16220.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16236.state;
if (!state) {
  const _module = _mod16236;
  const weakMap = new _mod16220.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16220.TypeError("Object already initialized");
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