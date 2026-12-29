// === Module 7177: ? ===

// Module 7177
import _mod19 from "module_19" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7173 */;

const useContext = _mod19.useContext;

export function useBottomSheetModalInternal(arg0) {
  const tmp = useContext(BottomSheetContext.BottomSheetModalInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'BottomSheetModalInternalContext' cannot be null!";
    }
  }
  return tmp;
}