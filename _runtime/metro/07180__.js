// === Module 7180: ? ===

// Module 7180
import _mod19 from "module_19" /* 19 */;
import _mod7008 from "module_7008" /* 7008 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7008.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}