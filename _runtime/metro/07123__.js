// _runtime/metro/07123__.js
import _mod19 from "00019__.js";
import _mod6951 from "06951__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6951.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}