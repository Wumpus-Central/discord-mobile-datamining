// _runtime/metro/07101__.js
import _mod19 from "00019__.js";
import BottomSheetContext from "../07102_BottomSheetContext.js";

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
}