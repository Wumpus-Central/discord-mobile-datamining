// === Module 16774: state ===

// Module 16774 (state)
import _mod16713 from "module_16713" /* 16713 */;
import _mod16729 from "module_16729" /* 16729 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16769 from "module_16769" /* 16769 */;
import _mod16775 from "module_16775" /* 16775 */;
import _mod16776 from "module_16776" /* 16776 */;

const require = globalThis.__r;

if (!_mod16775) {
  if (!_mod16729.state) {
    const tmp = _mod16776("state");
    let closure_6 = tmp;
    _mod16758[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_16736")(facade, closure_6)) {
        const typeError = new _mod16713.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16769(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_16736")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_16736")(arg0, closure_6);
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
          if (_mod16738(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16713.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16729.state;
if (!state) {
  const _module = _mod16729;
  const weakMap = new _mod16713.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod16713.TypeError("Object already initialized");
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