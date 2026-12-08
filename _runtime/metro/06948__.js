// _runtime/metro/06948__.js
import _mod19 from "00019__.js";
import _mod6949 from "06949__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6949.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}