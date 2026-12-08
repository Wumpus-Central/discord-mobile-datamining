// === Module 6950: ? ===

// Module 6950
import _mod19 from "module_19" /* 19 */;
import _mod6951 from "module_6951" /* 6951 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod6951.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}