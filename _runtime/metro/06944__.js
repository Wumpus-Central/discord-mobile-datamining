// === Module 6944: ? ===

// Module 6944
import _mod19 from "module_19" /* 19 */;
import _mod6945 from "module_6945" /* 6945 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6945.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}