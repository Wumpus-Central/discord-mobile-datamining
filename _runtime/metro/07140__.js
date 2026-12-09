// _runtime/metro/07140__.js
import _mod19 from "00019__.js";
import _mod6968 from "06968__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6968.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}