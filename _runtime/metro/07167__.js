// === Module 7167: ? ===

// Module 7167
import _mod19 from "module_19" /* 19 */;
import _mod7168 from "module_7168" /* 7168 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7168.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}