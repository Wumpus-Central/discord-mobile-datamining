// === Module 7174: ? ===

// Module 7174
import _mod19 from "module_19" /* 19 */;
import _mod7002 from "module_7002" /* 7002 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7002.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}