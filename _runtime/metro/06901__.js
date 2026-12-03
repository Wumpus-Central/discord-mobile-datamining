// === Module 6901: ? ===

// Module 6901
import _mod19 from "module_19" /* 19 */;
import _mod6902 from "module_6902" /* 6902 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6902.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}