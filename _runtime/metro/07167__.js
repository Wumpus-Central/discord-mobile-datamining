// _runtime/metro/07167__.js
import _mod19 from "00019__.js";
import _mod7168 from "07168__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7168.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}