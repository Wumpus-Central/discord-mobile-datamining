// _runtime/metro/07174__.js
import _mod19 from "00019__.js";
import _mod7002 from "07002__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7002.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}