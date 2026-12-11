// _runtime/metro/06996__.js
import _mod19 from "00019__.js";
import _mod6997 from "06997__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6997.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}