// === Module 7345: ? ===

// Module 7345
import _mod19 from "module_19" /* 19 */;
import _mod7173 from "module_7173" /* 7173 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7173.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}