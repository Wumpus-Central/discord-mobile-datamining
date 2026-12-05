// _runtime/metro/07122__.js
import _mod19 from "00019__.js";
import _mod6950 from "06950__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6950.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}