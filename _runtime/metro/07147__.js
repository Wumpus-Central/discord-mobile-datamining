// _runtime/metro/07147__.js
import _mod19 from "00019__.js";
import _mod6975 from "06975__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6975.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}