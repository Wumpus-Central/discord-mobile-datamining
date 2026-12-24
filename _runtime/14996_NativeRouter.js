// === Module 14996: NativeRouter ===

// Module 14996 (NativeRouter)
import _modDef5560 from "module_5560" /* 5560 */;
import _mod5563 from "module_5563" /* 5563 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5560.array, initialIndex: _modDef5560.number, getUserConfirmation: _modDef5560.func, keyLength: _modDef5560.number, children: _modDef5560.node };

export default NativeRouter;