// === Module 6973: ? ===

// Module 6973
import _mod19 from "module_19" /* 19 */;
import _mod6974 from "module_6974" /* 6974 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6974.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}