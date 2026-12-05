// === Module 6946: ? ===

// Module 6946
import _mod19 from "module_19" /* 19 */;
import _mod6947 from "module_6947" /* 6947 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6947.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}