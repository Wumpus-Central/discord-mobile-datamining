// === Module 7250: ? ===

// Module 7250
import _mod19 from "module_19" /* 19 */;
import _mod7078 from "module_7078" /* 7078 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7078.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}