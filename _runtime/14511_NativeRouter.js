// === Module 14511: NativeRouter ===

// Module 14511 (NativeRouter)
import _modDef5244 from "module_5244" /* 5244 */;
import _mod5247 from "module_5247" /* 5247 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5244.array, initialIndex: _modDef5244.number, getUserConfirmation: _modDef5244.func, keyLength: _modDef5244.number, children: _modDef5244.node };

export default NativeRouter;