// === Module 7097: ? ===

// Module 7097
import _mod19 from "module_19" /* 19 */;
import _mod7098 from "module_7098" /* 7098 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7098.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}