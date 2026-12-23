// === Module 14984: NativeRouter ===

// Module 14984 (NativeRouter)
import _modDef5558 from "module_5558" /* 5558 */;
import _mod5561 from "module_5561" /* 5561 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5558.array, initialIndex: _modDef5558.number, getUserConfirmation: _modDef5558.func, keyLength: _modDef5558.number, children: _modDef5558.node };

export default NativeRouter;