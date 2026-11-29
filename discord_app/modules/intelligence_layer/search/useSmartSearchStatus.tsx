// === Module 18968: useSmartSearchStatus ===

// Module 18968 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 13298 */;
import SmartSearchResultsStoreDefault from "SmartSearchResultsStore" /* 13299 */;
import SmartSearchTypes from "SmartSearchTypes" /* 13300 */;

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