// === Module 6945: ? ===

// Module 6945
import _mod19 from "module_19" /* 19 */;
import _mod6946 from "module_6946" /* 6946 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6946.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}