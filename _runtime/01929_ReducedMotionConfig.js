// === Module 1929: ReducedMotionConfig ===

// Module 1929 (ReducedMotionConfig)
import _mod19 from "module_19" /* 19 */;
import LayoutAnimationType from "LayoutAnimationType" /* 1706 */;
import _mod1852 from "module_1852" /* 1852 */;

const useEffect = _mod19.useEffect;

export function ReducedMotionConfig(mode) {
  mode = mode.mode;
  useEffect(() => {

  }, []);
  items = [mode];
  useEffect(() => {
    const jsValue = _mod1852.ReducedMotionManager.jsValue;
    if (LayoutAnimationType.ReduceMotion.System === mode) {
      const ReducedMotionManager3 = _mod1852.ReducedMotionManager;
      ReducedMotionManager3.setEnabled(_mod1852.isReducedMotionEnabledInSystem());
      const tmpResult = _mod1852;
    } else if (LayoutAnimationType.ReduceMotion.Always === mode) {
      const ReducedMotionManager2 = _mod1852.ReducedMotionManager;
      ReducedMotionManager2.setEnabled(true);
    } else if (LayoutAnimationType.ReduceMotion.Never === mode) {
      let ReducedMotionManager = _mod1852.ReducedMotionManager;
      ReducedMotionManager.setEnabled(false);
    }
    return () => {
      const ReducedMotionManager = mode(dependencyMap[2]).ReducedMotionManager;
      ReducedMotionManager.setEnabled(jsValue);
    };
  }, items);
  return null;
}