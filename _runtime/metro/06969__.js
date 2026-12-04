// === Module 6969: ? ===

// Module 6969
import _mod19 from "module_19" /* 19 */;
import _mod6970 from "module_6970" /* 6970 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6970.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}