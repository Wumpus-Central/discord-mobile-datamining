// === Module 7169: ? ===

// Module 7169
import _mod19 from "module_19" /* 19 */;
import _mod7170 from "module_7170" /* 7170 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7170.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}