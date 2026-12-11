// === Module 7179: ? ===

// Module 7179
import _mod19 from "module_19" /* 19 */;
import _mod7007 from "module_7007" /* 7007 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7007.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}