// === Module 16942: state ===

// Module 16942 (state)
import _mod16881 from "module_16881" /* 16881 */;
import _mod16897 from "module_16897" /* 16897 */;
import _mod16906 from "module_16906" /* 16906 */;
import _mod16926 from "module_16926" /* 16926 */;
import _mod16937 from "module_16937" /* 16937 */;
import _mod16943 from "module_16943" /* 16943 */;
import _mod16944 from "module_16944" /* 16944 */;

const require = globalThis.__r;

if (!_mod16943) {
  if (!_mod16897.state) {
    const tmp = _mod16944("state");
    let closure_6 = tmp;
    _mod16926[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16904")(facade, closure_6)) {
        const typeError = new _mod16881.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16937(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16904")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16904")(arg0, closure_6);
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
          if (_mod16906(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16881.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16897.state;
if (!state) {
  const _module = _mod16897;
  const weakMap = new _mod16881.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16881.TypeError("Object already initialized");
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