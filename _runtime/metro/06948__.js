// === Module 6948: ? ===

// Module 6948
import _mod19 from "module_19" /* 19 */;
import _mod6949 from "module_6949" /* 6949 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6949.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}