// _runtime/metro/07069__.js
import _mod19 from "00019__.js";
import _mod7070 from "07070__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7070.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}