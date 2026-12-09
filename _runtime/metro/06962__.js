// _runtime/metro/06962__.js
import _mod19 from "00019__.js";
import _mod6963 from "06963__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6963.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}