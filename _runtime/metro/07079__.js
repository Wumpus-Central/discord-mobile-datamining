// _runtime/metro/07079__.js
import _mod19 from "00019__.js";
import _mod6907 from "06907__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6907.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}