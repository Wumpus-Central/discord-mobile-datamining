// === Module 20033: useSmartSearchStatus ===

// Module 20033 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12388 */;
import SmartSearchResultsStoreDefault from "SmartSearchResultsStore" /* 12389 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12390 */;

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