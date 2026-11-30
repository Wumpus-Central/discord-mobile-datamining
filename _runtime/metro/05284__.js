// === Module 5284: ? ===

// Module 5284
import _mod19 from "module_19" /* 19 */;
import _mod5285 from "module_5285" /* 5285 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod5285.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}