// === Module 7167: ? ===

// Module 7167
import _mod19 from "module_19" /* 19 */;
import _mod7168 from "module_7168" /* 7168 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7168.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}