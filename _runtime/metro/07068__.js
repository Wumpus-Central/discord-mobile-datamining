// === Module 7068: ? ===

// Module 7068
import _mod19 from "module_19" /* 19 */;
import _mod7069 from "module_7069" /* 7069 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7069.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}