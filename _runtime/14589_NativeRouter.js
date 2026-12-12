// === Module 14589: NativeRouter ===

// Module 14589 (NativeRouter)
import _modDef5284 from "module_5284" /* 5284 */;
import _mod5287 from "module_5287" /* 5287 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5284.array, initialIndex: _modDef5284.number, getUserConfirmation: _modDef5284.func, keyLength: _modDef5284.number, children: _modDef5284.node };

export default NativeRouter;