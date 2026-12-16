// === Module 7072: ? ===

// Module 7072
import _mod19 from "module_19" /* 19 */;
import _mod7073 from "module_7073" /* 7073 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7073.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}