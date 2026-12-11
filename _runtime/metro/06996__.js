// === Module 6996: ? ===

// Module 6996
import _mod19 from "module_19" /* 19 */;
import _mod6997 from "module_6997" /* 6997 */;

const useContext = _mod19.useContext;

export () => {
  const tmp = useContext(_mod6997.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
}