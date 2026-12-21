// discord_app/modules/collectibles/native/search/CollectiblesShopSearchFilterSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import CollectibleSearchSortType from "../../../../../discord_common/js/shared/shared-constants/CollectibleSearchSortType.tsx";
import CollectibleSearchSortDirection from "../../../../../discord_common/js/shared/shared-constants/CollectibleSearchSortDirection.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2606 from "CollectiblesShopSearchFilterSheet.messages.js";
import shared from "../../../../design/shared.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import ButtonGroup from "../../../../design/components/ButtonGroup/native/ButtonGroup.native.tsx";
import useFilterState2 from "../../states/useFilterState.tsx";
import CollectiblesShopSearchFilterSheetUtils from "CollectiblesShopSearchFilterSheetUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function getSortOptionId(sortType) {
  sortType = sortType.sortType;
  if (CollectibleSearchSortType.CollectibleSearchSortType.RECENCY === sortType) {
    return obj.RECENCY;
  } else if (CollectibleSearchSortType.CollectibleSearchSortType.PRICE === sortType) {
    if (sortType.sortDirection === CollectibleSearchSortDirection.CollectibleSearchSortDirection.ASC) {
      let PRICE_DESC = obj.PRICE_ASC;
    } else {
      PRICE_DESC = obj.PRICE_DESC;
    }
    return PRICE_DESC;
  } else if (CollectibleSearchSortType.CollectibleSearchSortType.RELEVANCE === sortType) {
    return obj.RELEVANCE;
  } else {
    return obj.POPULARITY;
  }
}
const View = fn(17).View;
const CollectiblesShopConstants = fn(1073);
({ ALL_FILTERS: closure_6, SORT_OPTIONS: metroImportDefault } = CollectiblesShopConstants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let obj = {
  RELEVANCE: "relevance",
  RECENCY: "recent",
  PRICE_ASC: "price-asc",
  PRICE_DESC: "price-desc",
  POPULARITY: "popularity",
};
let obj2 = {
  [RELEVANCE]: fn(1114).t["XoeT/z"],
  [RECENCY]: fn(1114).t["51Bhiz"],
  [PRICE_ASC]: fn(1114).t.m8RVU2,
  [PRICE_DESC]: fn(1114).t.zBwQJO,
  [POPULARITY]: fn(1114).t.Y68e5p,
};
({ RELEVANCE, RECENCY, PRICE_ASC, PRICE_DESC, POPULARITY } = obj);
let obj3 = {};
obj3[fn(1075).CollectibleSearchItemType.AVATAR_DECORATION] = fn(1114).t.dRZYNE;
obj3[fn(1075).CollectibleSearchItemType.PROFILE_EFFECT] = fn(1114).t["1cNjtx"];
obj3[fn(1075).CollectibleSearchItemType.NAMEPLATE] = fn(1114).t.V68Fqz;
obj3[fn(1075).CollectibleSearchItemType.PROFILE_FRAME] = fn(1114).t.ecTJkR;
obj3[fn(1075).CollectibleSearchItemType.BUNDLE] = fn(1114).t.FYFpps;
const createStyles = fn(5299);
let closure_14 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  obj = {
    scrollContent: { paddingBottom },
    footer: {
      paddingHorizontal: nativeDefault.space.PX_16,
      paddingBottom: paddingBottom2,
      backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    },
    inlineFooter: { paddingBottom: paddingBottom2 },
  };
  return obj;
});
function SortSection(analyticsContext) {
  analyticsContext = analyticsContext.analyticsContext;
  onSetSort = undefined;
  let POPULARITY;
  obj = analyticsContext(18421);
  const filterState = obj.useFilterState();
  ({ sort, onSetSort } = filterState);
  const hasRelevanceFiltersResult = filterState.hasRelevanceFilters();
  dependencyMap = hasRelevanceFiltersResult;
  items = [hasRelevanceFiltersResult];
  const memo = noop.useMemo(() => {
    const found = metroImportDefault.filter(
      (sortType) => sortType.sortType !== analyticsContext(c2[7]).CollectibleSearchSortType.RELEVANCE || _undefined,
    );
    return found.map(getSortOptionId);
  }, items);
  ({ sortType, sortDirection } = sort);
  if (analyticsContext(1076).CollectibleSearchSortType.RECENCY === sortType) {
    POPULARITY = obj.RECENCY;
  } else if (tmp(1076).CollectibleSearchSortType.PRICE === sortType) {
    if (sortDirection === tmp(1077).CollectibleSearchSortDirection.ASC) {
      let PRICE_DESC = obj.PRICE_ASC;
    } else {
      PRICE_DESC = obj.PRICE_DESC;
    }
    POPULARITY = PRICE_DESC;
  } else if (tmp(1076).CollectibleSearchSortType.RELEVANCE === sortType) {
    POPULARITY = obj.RELEVANCE;
  } else {
    POPULARITY = obj.POPULARITY;
  }
  const items1 = [analyticsContext, onSetSort, POPULARITY];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    if (arg0 !== POPULARITY) {
      const found = metroImportDefault.find((sortType) => {
        sortType = sortType.sortType;
        if (analyticsContext(dependencyMap[7]).CollectibleSearchSortType.RECENCY === sortType) {
          POPULARITY = constants.RECENCY;
        } else if (analyticsContext(dependencyMap[7]).CollectibleSearchSortType.PRICE === sortType) {
          if (sortType.sortDirection === analyticsContext(dependencyMap[8]).CollectibleSearchSortDirection.ASC) {
            let PRICE_DESC = constants.PRICE_ASC;
          } else {
            PRICE_DESC = constants.PRICE_DESC;
          }
          POPULARITY = PRICE_DESC;
        } else if (analyticsContext(dependencyMap[7]).CollectibleSearchSortType.RELEVANCE === sortType) {
          POPULARITY = constants.RELEVANCE;
        } else {
          POPULARITY = constants.POPULARITY;
        }
        return POPULARITY === closure_0;
      });
      if (null != found) {
        const intl = util.intl;
        obj = CollectiblesShopSearchFilterSheetUtils;
        const _HermesInternal = HermesInternal;
        const result = obj.trackCollectiblesShopSearchFilterAction(
          "sort by " + intl.string(obj2[arg0]).toLowerCase(),
          analyticsContext,
        );
        onSetSort(found);
        const str = intl.string(obj2[arg0]);
      }
    }
  }, items1);
  obj2 = { title: null, hasIcons: false, value: null, onChange: null, children: null };
  let intl = tmp(1114).intl;
  obj2.title = intl.string(analyticsContext(1114).t.uaX705);
  obj2.value = POPULARITY;
  obj2.onChange = callback;
  obj2.children = memo.map((value) => {
    obj = { label: null, value: null };
    const intl = analyticsContext(_undefined[5]).intl;
    obj.label = intl.string(obj2[value]);
    obj.value = value;
    return closure_1_8(analyticsContext(_undefined[14]).TableRadioRow, obj, value);
  });
  return closure_8(analyticsContext(7013).TableRadioGroup, obj2);
}
function ItemTypeRow(itemType) {
  itemType = itemType.itemType;
  const analyticsContext = itemType.analyticsContext;
  onToggleItemType = undefined;
  const filterState = itemType(onToggleItemType[11]).useFilterState();
  ({ itemTypeFilters, onToggleItemType } = filterState);
  const checked = itemTypeFilters.has(itemType);
  let label = itemType;
  if (null != obj3[itemType]) {
    const intl = tmp(tmp2[5]).intl;
    label = intl.string(tmp5);
  }
  items = [analyticsContext, checked, itemType, label, onToggleItemType];
  const onPress = label.useCallback(() => {
    obj = CollectiblesShopSearchFilterSheetUtils;
    const result = obj.trackCollectiblesShopSearchFilterAction(
      CollectiblesShopSearchFilterSheetUtils.getFilterToggleCtaName("item type " + label.toLowerCase(), checked),
      analyticsContext,
    );
    onToggleItemType(itemType);
  }, items);
  return closure_8(itemType(onToggleItemType[15]).TableCheckboxRow, { label, checked, onPress });
}
function FooterButtons(arg0) {
  ({ onDone, onReset } = arg0);
  obj = { direction: "vertical", children: null };
  obj2 = { size: "lg", grow: true, text: null, onPress: null };
  const intl = util.intl;
  obj2.text = intl.string(util.t.i4jeWR);
  obj2.onPress = onDone;
  items = [React5(components_Button_Button.Button, obj2)];
  obj3 = { size: "lg", grow: true, variant: "secondary", text: null, onPress: null };
  const intl2 = util.intl;
  obj3.text = intl2.string(util.t.jwH6KZ);
  obj3.onPress = onReset;
  items[1] = React5(components_Button_Button.Button, obj3);
  obj.children = items;
  return React6(ButtonGroup.ButtonGroup, obj);
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/search/CollectiblesShopSearchFilterSheet.tsx");

export default function _default(analyticsContext) {
  analyticsContext = analyticsContext.analyticsContext;
  const onClose = analyticsContext.onClose;
  let filterState;
  _slicedToArray = undefined;
  filterState = analyticsContext(filterState[11]).useFilterState(
    (resetWithSearchQuery) => resetWithSearchQuery.resetWithSearchQuery,
  );
  obj = analyticsContext(filterState[11]);
  const isScreenReaderEnabled = analyticsContext(filterState[18]).useIsScreenReaderEnabled();
  const tmp6 = _slicedToArray(noop.useState(0), 2);
  _slicedToArray = tmp6[1];
  let num = 0;
  if (!isScreenReaderEnabled) {
    num = tmp6[0];
  }
  const tmp7Result = closure_14(num, onClose(filterState[19])().bottom);
  obj2 = analyticsContext(filterState[18]);
  const tmp5 = onClose;
  const unmountEffect = analyticsContext(filterState[20]).useUnmountEffect(() => {
    if (onClose != null) {
      tmp();
    }
  });
  items = [analyticsContext];
  const callback = noop.useCallback((nativeEvent) => {
    closure_3(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = noop.useCallback(() => {
    const result = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction(
      CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.DONE,
      analyticsContext,
    );
    ActionSheetActionCreatorsDefault.hideActionSheet(
      CollectiblesShopSearchFilterSheetUtils.COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY,
    );
  }, items);
  const items1 = [analyticsContext, filterState];
  const callback2 = noop.useCallback(() => {
    const result = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction(
      CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.RESET,
      analyticsContext,
    );
    const useFilterState = useFilterState2.useFilterState;
    filterState(useFilterState.getState().searchQuery);
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    const intl = util.intl;
    AccessibilityAnnouncer.announce(intl.string(_modDef2606.x4qjXg));
  }, items1);
  let intl = tmp(tmp2[5]).intl;
  const stringResult = intl.string(analyticsContext(filterState[5]).t.UdhTtk);
  const obj4 = {
    scrollable: true,
    startExpanded: true,
    header: closure_8(analyticsContext(filterState[25]).BottomSheetTitleHeader, { title: stringResult }),
    dismissAccessibilityLabel: stringResult,
    footer: null,
    children: null,
  };
  let tmp14Result = null;
  if (!isScreenReaderEnabled) {
    const obj5 = { style: tmp7Result.footer, onLayout: callback, children: null };
    const obj6 = { onDone: callback1, onReset: callback2 };
    obj5.children = closure_8(FooterButtons, obj6);
    tmp14Result = closure_8(View, obj5);
  }
  obj4.footer = tmp14Result;
  const obj7 = { contentContainerStyle: tmp7Result.scrollContent, children: null };
  const obj8 = { spacing: tmp5(filterState[10]).space.PX_24, children: null };
  const items2 = [closure_8(SortSection, { analyticsContext })];
  const obj9 = { title: null, hasIcons: false, children: null };
  const intl2 = tmp(tmp2[5]).intl;
  obj9.title = intl2.string(analyticsContext(filterState[5]).t.aDZysP);
  obj9.children = closure_6.map((itemType) => React5(ItemTypeRow, { itemType, analyticsContext }, itemType));
  items2[1] = closure_8(analyticsContext(filterState[28]).TableRowGroup, obj9);
  obj8.children = items2;
  const items3 = [closure_9(analyticsContext(filterState[27]).Stack, obj8)];
  let tmp14Result2 = null;
  if (isScreenReaderEnabled) {
    const obj10 = { style: tmp7Result.inlineFooter, children: null };
    const obj11 = { onDone: callback1, onReset: callback2 };
    obj10.children = closure_8(FooterButtons, obj11);
    tmp14Result2 = closure_8(View, obj10);
  }
  items3[1] = tmp14Result2;
  obj7.children = items3;
  obj4.children = closure_9(analyticsContext(filterState[26]).BottomSheetScrollView, obj7);
  return closure_8(analyticsContext(filterState[24]).ActionSheet, obj4);
}
