// _runtime/metro/07250__.js
import _mod19 from "00019__.js";
import _mod7078 from "07078__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7078.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}