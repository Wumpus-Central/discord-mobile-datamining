// _runtime/metro/07097__.js
import _mod19 from "00019__.js";
import _mod7098 from "07098__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7098.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}