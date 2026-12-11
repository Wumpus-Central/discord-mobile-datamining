// === Module 6998: ? ===

// Module 6998
import _mod19 from "module_19" /* 19 */;
import _mod6999 from "module_6999" /* 6999 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6999.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}