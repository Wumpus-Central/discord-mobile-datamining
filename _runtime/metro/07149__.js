// === Module 7149: ? ===

// Module 7149
import _mod19 from "module_19" /* 19 */;
import _mod6977 from "module_6977" /* 6977 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6977.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}