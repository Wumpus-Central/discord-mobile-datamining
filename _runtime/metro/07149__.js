// _runtime/metro/07149__.js
import _mod19 from "00019__.js";
import _mod6977 from "06977__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6977.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}