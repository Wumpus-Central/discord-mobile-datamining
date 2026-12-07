// === Module 14479: NativeRouter ===

// Module 14479 (NativeRouter)
import _modDef5227 from "module_5227" /* 5227 */;
import _mod5230 from "module_5230" /* 5230 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5227.array, initialIndex: _modDef5227.number, getUserConfirmation: _modDef5227.func, keyLength: _modDef5227.number, children: _modDef5227.node };

export default NativeRouter;