// _runtime/metro/06904__.js
import _mod19 from "00019__.js";
import _mod6905 from "06905__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6905.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}