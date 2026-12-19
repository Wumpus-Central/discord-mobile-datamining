// === Module 7247: ? ===

// Module 7247
import _mod19 from "module_19" /* 19 */;
import _mod7075 from "module_7075" /* 7075 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7075.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}