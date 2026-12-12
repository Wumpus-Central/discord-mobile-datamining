// _runtime/metro/07180__.js
import _mod19 from "00019__.js";
import _mod7008 from "07008__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7008.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}