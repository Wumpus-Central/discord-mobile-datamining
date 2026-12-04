// === Module 14371: NativeRouter ===

// Module 14371 (NativeRouter)
import _modDef5259 from "module_5259" /* 5259 */;
import _mod5262 from "module_5262" /* 5262 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5259.array, initialIndex: _modDef5259.number, getUserConfirmation: _modDef5259.func, keyLength: _modDef5259.number, children: _modDef5259.node };

export default NativeRouter;