// === Module 20135: useSmartSearchStatus ===

// Module 20135 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12628 */;
import SmartSearchResultsStoreDefault from "SmartSearchResultsStore" /* 12629 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12630 */;

const require = globalThis.__r;

require = fn;
SmartSearchResultsStoreDefault;
const size = fn(2);
const result = size.fileFinishedImporting("modules/intelligence_layer/search/useSmartSearchStatus.tsx");

export function useSmartSearchStatus(memo) {
  _require = memo;
  items = [SmartSearchResultsStore];
  const items1 = [memo];
  return require("initialize").useStateFromStoresObject(items, () => {
    if (null == closure_0) {
      let NOT_QUALIFIED = SmartSearchTypes.SmartSearchStatus.NOT_QUALIFIED;
    } else {
      NOT_QUALIFIED = SmartSearchUtils.getSmartSearchStatus(tmp, SmartSearchResultsStore);
    }
    return NOT_QUALIFIED;
  }, items1);
}