// === Module 7074: ? ===

// Module 7074
import _mod19 from "module_19" /* 19 */;
import _mod7075 from "module_7075" /* 7075 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7075.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}