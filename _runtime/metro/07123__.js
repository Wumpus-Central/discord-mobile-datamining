// === Module 7123: ? ===

// Module 7123
import _mod19 from "module_19" /* 19 */;
import _mod6951 from "module_6951" /* 6951 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6951.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}