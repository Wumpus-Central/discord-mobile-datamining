// _runtime/metro/07247__.js
import _mod19 from "00019__.js";
import _mod7075 from "07075__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7075.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}