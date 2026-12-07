// === Module 6947: ? ===

// Module 6947
import _mod19 from "module_19" /* 19 */;
import _mod6948 from "module_6948" /* 6948 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6948.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}