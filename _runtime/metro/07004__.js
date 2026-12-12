// === Module 7004: ? ===

// Module 7004
import _mod19 from "module_19" /* 19 */;
import _mod7005 from "module_7005" /* 7005 */;

const useContext = _mod19.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(_mod7005.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}