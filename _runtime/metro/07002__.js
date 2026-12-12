// === Module 7002: ? ===

// Module 7002
import _mod19 from "module_19" /* 19 */;
import _mod7003 from "module_7003" /* 7003 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7003.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}