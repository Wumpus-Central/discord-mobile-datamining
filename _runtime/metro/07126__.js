// === Module 7126: ? ===

// Module 7126
import _mod19 from "module_19" /* 19 */;
import _mod6954 from "module_6954" /* 6954 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6954.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}