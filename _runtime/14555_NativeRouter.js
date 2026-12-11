// === Module 14555: NativeRouter ===

// Module 14555 (NativeRouter)
import _modDef5278 from "module_5278" /* 5278 */;
import _mod5281 from "module_5281" /* 5281 */;
import noop from "module_19" /* 19 */;

require = fn;
class NativeRouter {
  constructor(arg0) {
    obj = {};
    merged = Object.assign(global);
    return jsx(closure_0(closure_1[3]).MemoryRouter, obj);
  }
}
const Alert = fn(17).Alert;
const jsx = fn(21).jsx;
NativeRouter.defaultProps = {
  getUserConfirmation(captureScreenshotError, fn2) {
    closure_0 = fn2;
    items = [
      {
        text: "Cancel",
        onPress() {
          return closure_0(false);
        }
      },
      {
        text: "OK",
        onPress() {
          return closure_0(true);
        }
      }
    ];
    Alert.alert("Confirm", captureScreenshotError, items);
  }
};
NativeRouter.propTypes = { initialEntries: _modDef5278.array, initialIndex: _modDef5278.number, getUserConfirmation: _modDef5278.func, keyLength: _modDef5278.number, children: _modDef5278.node };

export default NativeRouter;