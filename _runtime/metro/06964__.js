// === Module 6964: ? ===

// Module 6964
import _mod19 from "module_19" /* 19 */;
import _mod6965 from "module_6965" /* 6965 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6965.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}