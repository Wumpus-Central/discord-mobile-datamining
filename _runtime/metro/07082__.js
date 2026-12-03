// === Module 7082: ? ===

// Module 7082
import _mod19 from "module_19" /* 19 */;
import _mod6910 from "module_6910" /* 6910 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6910.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}