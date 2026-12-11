// _runtime/metro/07001__.js
import _mod19 from "00019__.js";
import _mod7002 from "07002__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7002.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}