// discord_app/modules/collectibles/native/search/CollectiblesShopSearchFilterSheetUtils.tsx
import Constants from "../../../../Constants.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting(
  "modules/collectibles/native/search/CollectiblesShopSearchFilterSheetUtils.tsx",
);

export const COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY = "collectibles-shop-search-filter-sheet";
export const CollectiblesShopSearchFilterCtaName = {
  OPEN: "filter sheet open",
  DONE: "filter sheet done",
  RESET: "filter reset",
};
export function getFilterToggleCtaName(arg0, checked) {
  let str = "on";
  if (checked) {
    str = "off";
  }
  return "filter " + arg0 + " " + str;
}
export function trackCollectiblesShopSearchFilterAction(DONE, analyticsContext) {
  let sessionId;
  if (analyticsContext != null) {
    sessionId = analyticsContext.sessionId;
  }
  const obj2 = {
    collectibles_shop_session_id: sessionId,
    page_section: null,
    page_category: null,
    page_index: null,
    page_size: null,
    cta_name: null,
    page_type: "search",
  };
  let pageSection;
  if (analyticsContext != null) {
    pageSection = analyticsContext.pageSection;
  }
  obj2.page_section = pageSection;
  let pageCategory;
  if (analyticsContext != null) {
    pageCategory = analyticsContext.pageCategory;
  }
  obj2.page_category = pageCategory;
  let pageIndex;
  if (analyticsContext != null) {
    pageIndex = analyticsContext.pageIndex;
  }
  obj2.page_index = pageIndex;
  let pageSize;
  if (analyticsContext != null) {
    pageSize = analyticsContext.pageSize;
  }
  obj2.page_size = pageSize;
  obj2.cta_name = DONE;
  AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
}
export function getHasActiveSearchFilters(itemTypeFilters) {
  return itemTypeFilters.itemTypeFilters.size > 0;
}
