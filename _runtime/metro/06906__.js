// === Module 6906: ? ===

// Module 6906
import _mod19 from "module_19" /* 19 */;
import _mod6907 from "module_6907" /* 6907 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6907.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}