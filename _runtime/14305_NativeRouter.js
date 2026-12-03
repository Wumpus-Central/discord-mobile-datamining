// === Module 14305: NativeRouter ===

// Module 14305 (NativeRouter)
import _modDef5195 from "module_5195" /* 5195 */;
import _mod5198 from "module_5198" /* 5198 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5195.array, initialIndex: _modDef5195.number, getUserConfirmation: _modDef5195.func, keyLength: _modDef5195.number, children: _modDef5195.node };

export default NativeRouter;