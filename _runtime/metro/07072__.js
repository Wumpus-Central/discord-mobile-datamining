// _runtime/metro/07072__.js
import _mod19 from "00019__.js";
import _mod7073 from "07073__.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod7073.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}