// === Module 7079: ? ===

// Module 7079
import _mod19 from "module_19" /* 19 */;
import _mod6907 from "module_6907" /* 6907 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6907.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}