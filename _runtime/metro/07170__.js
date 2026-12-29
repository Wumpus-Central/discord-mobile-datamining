// === Module 7170: ? ===

// Module 7170
import _mod19 from "module_19" /* 19 */;
import _mod7171 from "module_7171" /* 7171 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7171.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}