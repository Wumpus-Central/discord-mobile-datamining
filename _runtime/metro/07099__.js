// === Module 7099: ? ===

// Module 7099
import _mod19 from "module_19" /* 19 */;
import _mod7100 from "module_7100" /* 7100 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7100.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}