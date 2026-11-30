// === Module 13834: NativeRouter ===

// Module 13834 (NativeRouter)
import _modDef5085 from "module_5085" /* 5085 */;
import _mod5088 from "module_5088" /* 5088 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5085.array, initialIndex: _modDef5085.number, getUserConfirmation: _modDef5085.func, keyLength: _modDef5085.number, children: _modDef5085.node };

export default NativeRouter;