// _runtime/metro/07345__.js
import _mod19 from "00019__.js";
import _mod7173 from "07173__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7173.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}