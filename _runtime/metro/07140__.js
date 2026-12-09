// === Module 7140: ? ===

// Module 7140
import _mod19 from "module_19" /* 19 */;
import _mod6968 from "module_6968" /* 6968 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6968.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}