// _runtime/metro/07265__.js
import _mod19 from "00019__.js";
import _mod7093 from "07093__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7093.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}