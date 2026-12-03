// === Module 19609: smartSearchViewabilityConfig ===

// Module 19609 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 8998 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13044 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13065 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13070 */;
import size from "module_2" /* 2 */;

const SearchListItemTypes = SearchConstants.SearchListItemTypes;
const items = [
  {
    viewabilityConfig: { viewAreaCoveragePercentThreshold: SmartSearchConstants.SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT, waitForInteraction: false },
    onViewableItemsChanged(viewableItems) {
      viewableItems = viewableItems.viewableItems;
      const someResult = viewableItems.some((item) => item.item.type === constants.SMART_SEARCH);
      SmartSearchAnalyticsManagerDefault.setIsRowViewable(someResult, SearchSessionAnalyticsManagerDefault);
    }
  }
];
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/smartSearchViewabilityConfig.tsx");

export const smartSearchViewabilityConfig = items;