// === Module 14487: NativeRouter ===

// Module 14487 (NativeRouter)
import _modDef5230 from "module_5230" /* 5230 */;
import _mod5233 from "module_5233" /* 5233 */;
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
NativeRouter.propTypes = { initialEntries: _modDef5230.array, initialIndex: _modDef5230.number, getUserConfirmation: _modDef5230.func, keyLength: _modDef5230.number, children: _modDef5230.node };

export default NativeRouter;