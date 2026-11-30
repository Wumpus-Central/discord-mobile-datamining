// === Module 5460: ? ===

// Module 5460
import _mod19 from "module_19" /* 19 */;
import _mod5288 from "module_5288" /* 5288 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod5288.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}