// === Module 15113: useFrameBySurface ===

// Module 15113 (useFrameBySurface)
import FramesStore from "FramesStore" /* 5579 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/utils/useFrameBySurface.tsx");

export default function useFrameBySurface(application_id, memo) {
  _require = application_id;
  dependencyMap = memo;
  items = [FramesStore];
  const items1 = [application_id, memo];
  return require("initialize").useStateFromStores(items, () => {
    if (null != closure_0) {
      return FramesStore.getFrameBySurface(tmp, closure_1);
    }
  }, items1);
};