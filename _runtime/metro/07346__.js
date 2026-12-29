// === Module 7346: ? ===

// Module 7346
import _mod19 from "module_19" /* 19 */;
import _mod7174 from "module_7174" /* 7174 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7174.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}