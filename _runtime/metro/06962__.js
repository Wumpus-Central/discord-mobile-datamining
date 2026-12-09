// === Module 6962: ? ===

// Module 6962
import _mod19 from "module_19" /* 19 */;
import _mod6963 from "module_6963" /* 6963 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6963.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}