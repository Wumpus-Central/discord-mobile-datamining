// === Module 7168: ? ===

// Module 7168
import _mod19 from "module_19" /* 19 */;
import _mod7169 from "module_7169" /* 7169 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7169.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}