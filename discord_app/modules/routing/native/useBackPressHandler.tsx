// === Module 5753: useBackPressHandler ===

// Module 5753 (useBackPressHandler)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import KeyCommands from "KeyCommands" /* 5754 */;
import noop from "module_19" /* 19 */;

const BackPressTracking = tmp(5756);
require = fn;
const NativeModules = fn(17).NativeModules;
const size = fn(2);
const result = size.fileFinishedImporting("modules/routing/native/useBackPressHandler.tsx");

export default function useBackPressHandler(current) {
  let flag = isAndroidResult;
  if (isAndroidResult === undefined) {
    flag = true;
  }
  noop = undefined;
  noop = noop.useRef(current);
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_2.current = current;
  });
  items = [flag];
  const effect = noop.useEffect(() => {
    if (flag) {
      const fn = () => ref.current();
      const obj2 = { input: KeyCommands.KeyInputs.ESCAPE, eventName: "keyCommandBackPress", onKeyCommand: fn };
      let fn2 = KeyCommands.subscribeKeyCommand(obj2);
      if (!obj3.isIOS()) {
        closure_1 = BackPressTracking.addBackPressListener(fn);
        fn2 = () => {
          closure_1.remove();
          fn2();
        };
        const tmpResult = BackPressTracking;
      }
      return fn2;
    }
  }, items);
};
export function subscribeToBackPress(onKeyCommand) {
  const obj = KeyCommands;
  const subscribeKeyCommandResult = obj.subscribeKeyCommand({ input: KeyCommands.KeyInputs.ESCAPE, eventName: "keyCommandBackPress", onKeyCommand });
  require = subscribeKeyCommandResult;
  const obj2 = { input: KeyCommands.KeyInputs.ESCAPE, eventName: "keyCommandBackPress", onKeyCommand };
  if (obj3.isIOS()) {
    return subscribeKeyCommandResult;
  } else {
    closure_1 = BackPressTracking.addBackPressListener(onKeyCommand);
    return () => {
      closure_1.remove();
      fn2();
    };
  }
  obj3 = PlatformUtils;
}
export const BackPressHandler = {
  minimize() {
    const MinimizeApp = NativeModules.MinimizeApp;
    MinimizeApp.minimizeApp();
    return true;
  }
};