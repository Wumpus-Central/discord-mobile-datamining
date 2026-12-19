// === Module 14821: NativeRouter ===

// Module 14821 (NativeRouter)
import _modDef5461 from "module_5461" /* 5461 */;
import _mod5464 from "module_5464" /* 5464 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5461.array, initialIndex: _modDef5461.number, getUserConfirmation: _modDef5461.func, keyLength: _modDef5461.number, children: _modDef5461.node };

export default NativeRouter;