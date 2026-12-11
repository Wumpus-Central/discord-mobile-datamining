// _runtime/metro/07179__.js
import _mod19 from "00019__.js";
import _mod7007 from "07007__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7007.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}