// _runtime/metro/07346__.js
import _mod19 from "00019__.js";
import _mod7174 from "07174__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7174.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}