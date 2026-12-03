// _runtime/01925_ReducedMotionConfig.js
import _mod19 from "metro/00019__.js";
import LayoutAnimationType from "01702_LayoutAnimationType.js";
import _mod1848 from "metro/01848__.js";

const useEffect = _mod19.useEffect;

export function ReducedMotionConfig(mode) {
  mode = mode.mode;
  useEffect(() => {}, []);
  items = [mode];
  useEffect(() => {
    const jsValue = _mod1848.ReducedMotionManager.jsValue;
    if (LayoutAnimationType.ReduceMotion.System === mode) {
      const ReducedMotionManager3 = _mod1848.ReducedMotionManager;
      ReducedMotionManager3.setEnabled(_mod1848.isReducedMotionEnabledInSystem());
      const tmpResult = _mod1848;
    } else if (LayoutAnimationType.ReduceMotion.Always === mode) {
      const ReducedMotionManager2 = _mod1848.ReducedMotionManager;
      ReducedMotionManager2.setEnabled(true);
    } else if (LayoutAnimationType.ReduceMotion.Never === mode) {
      let ReducedMotionManager = _mod1848.ReducedMotionManager;
      ReducedMotionManager.setEnabled(false);
    }
    return () => {
      const ReducedMotionManager = mode(dependencyMap[2]).ReducedMotionManager;
      ReducedMotionManager.setEnabled(jsValue);
    };
  }, items);
  return null;
}
