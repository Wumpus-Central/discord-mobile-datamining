// === Module 14721: NativeRouter ===

// Module 14721 (NativeRouter)
import _modDef5355 from "module_5355" /* 5355 */;
import _mod5358 from "module_5358" /* 5358 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5355.array, initialIndex: _modDef5355.number, getUserConfirmation: _modDef5355.func, keyLength: _modDef5355.number, children: _modDef5355.node };

export default NativeRouter;