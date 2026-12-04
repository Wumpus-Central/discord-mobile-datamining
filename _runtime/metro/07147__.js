// === Module 7147: ? ===

// Module 7147
import _mod19 from "module_19" /* 19 */;
import _mod6975 from "module_6975" /* 6975 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6975.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}