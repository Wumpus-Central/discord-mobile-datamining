// _runtime/metro/05282__.js
import _mod19 from "00019__.js";
import _mod5283 from "05283__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod5283.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}