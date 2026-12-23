// discord_app/modules/collectibles/native/search/openCollectiblesShopSearchFilterSheet.tsx
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import CollectiblesShopSearchFilterSheetUtils from "CollectiblesShopSearchFilterSheetUtils.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/collectibles/native/search/openCollectiblesShopSearchFilterSheet.tsx");

export function openCollectiblesShopSearchFilterSheet(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const analyticsContext = obj.analyticsContext;
  const result = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction(
    CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.OPEN,
    analyticsContext,
  );
  const obj3 = ActionSheetActionCreatorsDefault;
  obj3.openLazy(
    asyncRequireImpl(18540, dependencyMap.paths),
    CollectiblesShopSearchFilterSheetUtils.COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY,
    { analyticsContext, onClose: obj.onClose },
  );
}
