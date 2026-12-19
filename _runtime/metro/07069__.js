// === Module 7069: ? ===

// Module 7069
import _mod19 from "module_19" /* 19 */;
import _mod7070 from "module_7070" /* 7070 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7070.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}