// _runtime/metro/07165__.js
import _mod19 from "00019__.js";
import _mod7166 from "07166__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7166.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}