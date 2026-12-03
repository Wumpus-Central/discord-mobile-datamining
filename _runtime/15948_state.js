// === Module 15948: state ===

// Module 15948 (state)
import _mod15887 from "module_15887" /* 15887 */;
import _mod15903 from "module_15903" /* 15903 */;
import _mod15912 from "module_15912" /* 15912 */;
import _mod15932 from "module_15932" /* 15932 */;
import _mod15943 from "module_15943" /* 15943 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15950 from "module_15950" /* 15950 */;

const require = globalThis.__r;

if (!_mod15949) {
  if (!_mod15903.state) {
    const tmp = _mod15950("state");
    let closure_6 = tmp;
    _mod15932[tmp] = true;
    let fn = function t(facade, arg1) {
      if (require("module_15910")(facade, closure_6)) {
        const typeError = new _mod15887.TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod15943(facade, closure_6, arg1);
        return arg1;
      }
    };
    let fn4 = fn;
    let fn2 = function n(arg0) {
      return require("module_15910")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    let fn5 = fn2;
    let fn3 = function u(arg0) {
      return require("module_15910")(arg0, closure_6);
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
          if (_mod15912(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod15887.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod15903.state;
if (!state) {
  const _module = _mod15903;
  const weakMap = new _mod15887.WeakMap();
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  if (state.has(facade)) {
    const typeError = new _mod15887.TypeError("Object already initialized");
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