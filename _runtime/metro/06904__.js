// === Module 6904: ? ===

// Module 6904
import _mod19 from "module_19" /* 19 */;
import _mod6905 from "module_6905" /* 6905 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6905.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}