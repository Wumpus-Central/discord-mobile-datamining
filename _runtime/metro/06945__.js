// _runtime/metro/06945__.js
import _mod19 from "00019__.js";
import _mod6946 from "06946__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6946.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}