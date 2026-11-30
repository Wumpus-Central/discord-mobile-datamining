// === Module 5282: ? ===

// Module 5282
import _mod19 from "module_19" /* 19 */;
import _mod5283 from "module_5283" /* 5283 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod5283.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}