// === Module 7122: ? ===

// Module 7122
import _mod19 from "module_19" /* 19 */;
import _mod6950 from "module_6950" /* 6950 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6950.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}