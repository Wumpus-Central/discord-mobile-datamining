// === Module 18664: openCollectiblesShopSearchFilterSheet ===

// Module 18664 (openCollectiblesShopSearchFilterSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import CollectiblesShopSearchFilterSheetUtils from "CollectiblesShopSearchFilterSheetUtils" /* 18663 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/collectibles/native/search/openCollectiblesShopSearchFilterSheet.tsx");

export function openCollectiblesShopSearchFilterSheet(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const analyticsContext = obj.analyticsContext;
  const result = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction(CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.OPEN, analyticsContext);
  const obj3 = ActionSheetActionCreatorsDefault;
  obj3.openLazy(asyncRequireImpl(18665, dependencyMap.paths), CollectiblesShopSearchFilterSheetUtils.COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY, { analyticsContext, onClose: obj.onClose });
}