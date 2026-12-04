// _runtime/metro/06971__.js
import _mod19 from "00019__.js";
import _mod6972 from "06972__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6972.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}