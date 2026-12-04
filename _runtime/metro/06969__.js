// _runtime/metro/06969__.js
import _mod19 from "00019__.js";
import _mod6970 from "06970__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6970.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}