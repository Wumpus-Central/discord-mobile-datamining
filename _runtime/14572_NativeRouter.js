// === Module 14572: NativeRouter ===

// Module 14572 (NativeRouter)
import _modDef5282 from "module_5282" /* 5282 */;
import _mod5285 from "module_5285" /* 5285 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5282.array, initialIndex: _modDef5282.number, getUserConfirmation: _modDef5282.func, keyLength: _modDef5282.number, children: _modDef5282.node };

export default NativeRouter;