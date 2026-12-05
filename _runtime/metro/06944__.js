// _runtime/metro/06944__.js
import _mod19 from "00019__.js";
import _mod6945 from "06945__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6945.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}