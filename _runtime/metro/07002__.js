// _runtime/metro/07002__.js
import _mod19 from "00019__.js";
import _mod7003 from "07003__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7003.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}