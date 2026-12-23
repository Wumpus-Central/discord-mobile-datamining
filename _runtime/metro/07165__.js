// === Module 7165: ? ===

// Module 7165
import _mod19 from "module_19" /* 19 */;
import _mod7166 from "module_7166" /* 7166 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7166.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}