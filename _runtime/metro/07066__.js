// === Module 7066: ? ===

// Module 7066
import _mod19 from "module_19" /* 19 */;
import _mod7067 from "module_7067" /* 7067 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7067.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}