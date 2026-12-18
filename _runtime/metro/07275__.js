// _runtime/metro/07275__.js
import _mod19 from "00019__.js";
import _mod7103 from "07103__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7103.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}