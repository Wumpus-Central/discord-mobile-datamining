// _runtime/metro/07244__.js
import _mod19 from "00019__.js";
import _mod7072 from "07072__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7072.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}