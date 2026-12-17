// _runtime/metro/07087__.js
import _mod19 from "00019__.js";
import _mod7088 from "07088__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7088.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}