// === Module 14680: NativeRouter ===

// Module 14680 (NativeRouter)
import _modDef5350 from "module_5350" /* 5350 */;
import _mod5353 from "module_5353" /* 5353 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5350.array, initialIndex: _modDef5350.number, getUserConfirmation: _modDef5350.func, keyLength: _modDef5350.number, children: _modDef5350.node };

export default NativeRouter;