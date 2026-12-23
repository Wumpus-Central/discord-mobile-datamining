// === Module 7343: ? ===

// Module 7343
import _mod19 from "module_19" /* 19 */;
import _mod7171 from "module_7171" /* 7171 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7171.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}