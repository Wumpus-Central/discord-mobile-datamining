// _runtime/metro/07168__.js
import _mod19 from "00019__.js";
import _mod7169 from "07169__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7169.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}