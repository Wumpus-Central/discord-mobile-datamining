// discord_app/modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGridActionSheet.tsx
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import CollectiblesActionCreators from "../../../../collectibles/CollectiblesActionCreators.tsx";
import CollectiblesNoneOptionTile from "CollectiblesNoneOptionTile.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import CollectiblesPurchaseStore from "../../../../collectibles/CollectiblesPurchaseStore.tsx";

require = fn;
function getItemKey(skuId) {
  return skuId.skuId;
}
const CollectiblesShopConstants = fn(1073);
({
  CollectiblesMobileShopScreen: closure_6,
  NONE_ITEM: metroImportDefault,
  SHOP_ITEM: closure_8,
} = CollectiblesShopConstants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGridActionSheet.tsx",
);

export function CollectiblesSelectionGridActionSheet(sections) {
  ({ title, guildId } = sections);
  ({ analyticsLocations, analyticsSource } = sections);
  sections = sections.sections;
  const selectedSkuId = sections.selectedSkuId;
  const onSelect = sections.onSelect;
  const onApply = sections.onApply;
  const onClose = sections.onClose;
  const OptionComponent = sections.OptionComponent;
  let analyticsLocations2;
  let first;
  closure_10 = undefined;
  getItemKey = undefined;
  let callback3;
  c13 = undefined;
  let obj = guildId(sections[5]);
  const tmp3 = analyticsSource;
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = analyticsSource(sections[6])(analyticsLocations, analyticsSource).analyticsLocations;
  const tmp4 = analyticsSource(sections[6]);
  const getOrFetchCollectiblesCategoriesAndPurchases = guildId(
    sections[7],
  ).useGetOrFetchCollectiblesCategoriesAndPurchases();
  const tmpResult = guildId(sections[7]);
  items = [onApply];
  const items1 = [sections];
  const stateFromStores = guildId(sections[8]).useStateFromStores(items, () => onApply.isFetching);
  const memo = onSelect.useMemo(
    () =>
      sections.map((items) => {
        const obj = {};
        const merged = Object.assign(items);
        items = items.items;
        obj.items = items.filter((skuId) => skuId.skuId !== skuId.skuId);
        return obj;
      }),
    items1,
  );
  const tmp8 = selectedSkuId(onSelect.useState(undefined), 2);
  first = tmp8[0];
  closure_10 = tmp8[1];
  const items2 = [first, selectedSkuId, onSelect];
  getItemKey = onSelect.useCallback((arg0) => {
    if (undefined === first) {
      let tmp2 = selectedSkuId;
      if (selectedSkuId == null) {
        tmp2 = null;
      }
      closure_10(tmp2);
    }
    onSelect(arg0);
  }, items2);
  const items3 = [onApply];
  const items4 = [onClose, analyticsLocations2, analyticsSource];
  const callback1 = onSelect.useCallback((arg0) => {
    closure_10(undefined);
    onApply(arg0);
  }, items3);
  const items5 = [getItemKey];
  const callback2 = onSelect.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    const result = CollectiblesActionCreators.openCollectiblesShopMobile({
      analyticsLocations: analyticsLocations2,
      analyticsSource,
      screen: constants.FEATURED_PAGE,
    });
    const obj2 = { analyticsLocations: analyticsLocations2, analyticsSource, screen: constants.FEATURED_PAGE };
    ActionSheetActionCreatorsDefault.hideActionSheet();
  }, items4);
  callback3 = onSelect.useCallback(() => callback(null), items5);
  const items6 = [OptionComponent, selectedSkuId, getItemKey, callback3, guildId];
  const callback4 = onSelect.useCallback((skuId, size) => {
    if (skuId.skuId === skuId.skuId) {
      const obj2 = { size, isSelected: null == selectedSkuId, onSelect: callback3, isGuildProfile: null != guildId };
      let tmp5 = React6(CollectiblesNoneOptionTile.CollectiblesNoneOptionTile, obj2);
    } else {
      const obj = { item: skuId, size, isSelected: skuId.skuId === selectedSkuId, onSelect };
      tmp5 = React6(OptionComponent, obj);
    }
    return tmp5;
  }, items6);
  const tmpResult3 = guildId(sections[8]);
  const isScreenReaderEnabled = guildId(sections[12]).useIsScreenReaderEnabled();
  const tmpResult4 = guildId(sections[12]);
  [tmp17, c13] = selectedSkuId(onSelect.useState(0), 2);
  let obj2 = {
    user: sections.user,
    currentSkuId: null,
    selectedSkuId: null,
    onApply: null,
    onClose: null,
    analyticsLocations: null,
    analyticsSource: null,
  };
  let tmp19 = selectedSkuId;
  const callback5 = onSelect.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  if (undefined !== first) {
    tmp19 = first;
  }
  obj2.currentSkuId = tmp19;
  obj2.selectedSkuId = selectedSkuId;
  obj2.onApply = callback1;
  obj2.onClose = onClose;
  obj2.analyticsLocations = analyticsLocations2;
  obj2.analyticsSource = analyticsSource;
  if (isScreenReaderEnabled) {
    const obj3 = {};
    let merged = Object.assign(obj2);
    let tmp28 = tmp20;
    const tmp20Result = tmp20(tmp(tmp21).EditCollectiblesAccessibleFooterButton, obj3);
  } else {
    const obj4 = {};
    const merged1 = Object.assign(obj2);
    obj4.isUserProfileEditingRefresh = true;
    obj4.onLayout = callback5;
    const tmp3Result = tmp3(tmp21);
    tmp28 = tmp20;
    const tmp20Result2 = tmp20(tmp3(tmp21), obj4);
  }
  const obj5 = { value: analyticsLocations2, children: null };
  const obj6 = {
    ref: obj.useBottomSheetRef().bottomSheetRef,
    title,
    onPressShop: callback2,
    onDismiss: onClose,
    footer: tmp20Result2,
    children: null,
  };
  const obj7 = {
    sections: memo,
    renderOption: callback4,
    getItemKey,
    accessibilityLabel: title,
    selectedSkuId,
    bottomInset: null,
    isFetching: null,
  };
  let num = 0;
  if (!isScreenReaderEnabled) {
    num = tmp17;
  }
  const obj8 = { children: null };
  obj7.bottomInset = num;
  obj7.isFetching = stateFromStores;
  const items7 = [tmp28(guildId(sections[16]).CollectiblesSelectionGrid, obj7), tmp20Result];
  obj6.children = items7;
  obj5.children = closure_10(guildId(sections[15]).CollectiblesSelectionBottomSheet, obj6);
  obj8.children = tmp28(guildId(sections[6]).AnalyticsLocationProvider, obj5);
  return tmp28(guildId(sections[14]).ThemeContextProvider, obj8);
}
