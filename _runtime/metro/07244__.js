// === Module 7244: ? ===

// Module 7244
import _mod19 from "module_19" /* 19 */;
import _mod7072 from "module_7072" /* 7072 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7072.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}