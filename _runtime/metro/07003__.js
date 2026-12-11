// === Module 7003: ? ===

// Module 7003
import _mod19 from "module_19" /* 19 */;
import _mod7004 from "module_7004" /* 7004 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7004.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}