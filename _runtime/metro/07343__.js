// _runtime/metro/07343__.js
import _mod19 from "00019__.js";
import _mod7171 from "07171__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7171.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}