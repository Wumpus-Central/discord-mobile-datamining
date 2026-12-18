// === Module 7275: ? ===

// Module 7275
import _mod19 from "module_19" /* 19 */;
import _mod7103 from "module_7103" /* 7103 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7103.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}