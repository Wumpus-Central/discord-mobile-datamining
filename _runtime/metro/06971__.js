// === Module 6971: ? ===

// Module 6971
import _mod19 from "module_19" /* 19 */;
import _mod6972 from "module_6972" /* 6972 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6972.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}