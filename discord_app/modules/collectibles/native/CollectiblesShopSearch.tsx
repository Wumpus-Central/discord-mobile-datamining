// discord_app/modules/collectibles/native/CollectiblesShopSearch.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import v1 from "../../../../_runtime/01272_v1.js";
import setAccessibilityFocus from "../../a11y/native/setAccessibilityFocus.android.tsx";
import useInitialValueDefault from "../../../hooks/useInitialValue.tsx";
import CollectiblesAnalyticsContext from "../CollectiblesAnalyticsContext.tsx";
import openCollectiblesShopSearchFilterSheet from "search/openCollectiblesShopSearchFilterSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function CollectiblesShopSearchFilterButton(sessionId) {
  sessionId = sessionId.sessionId;
  let onClose;
  const filterState = sessionId(onClose[8]).useFilterState(sessionId(onClose[9]).getHasActiveSearchFilters);
  const ref = noop.useRef(null);
  onClose = noop.useCallback(() => {
    const result = setAccessibilityFocus.setAccessibilityFocus({ ref, delay: 100 });
  }, []);
  items = [onClose, sessionId];
  const callback1 = noop.useCallback(() => {
    const obj2 = { analyticsContext: { sessionId }, onClose };
    const result = openCollectiblesShopSearchFilterSheet.openCollectiblesShopSearchFilterSheet(obj2);
  }, items);
  let obj2 = { ref, variant: null, size: "md", accessibilityLabel: null, icon: null, onPress: null };
  let str = "tertiary";
  if (filterState) {
    str = "primary";
  }
  obj2.variant = str;
  const intl = tmp(tmp2[13]).intl;
  const string = intl.string;
  if (filterState) {
    let stringResult = string(ref(tmp2[14]).Wz6nLs);
  } else {
    stringResult = string(tmp(tmp2[13]).t.UdhTtk);
  }
  obj2.accessibilityLabel = stringResult;
  let str2 = "redesign-button-tertiary-text";
  if (filterState) {
    str2 = "control-primary-text-default";
  }
  obj2.icon = closure_10(sessionId(onClose[15]).FiltersHorizontalIcon, { size: "md", color: str2 });
  obj2.onPress = callback1;
  return closure_10(sessionId(onClose[12]).IconButton, obj2);
}
const View = fn(17).View;
const CollectiblesShopConstants = fn(1073);
({
  CollectiblesSearchBarCTAName: hasOwnProperty,
  CollectiblesSearchBarTileType: closure_6,
  CollectiblesSearchInputMethod: metroImportDefault,
  SHOP_SEARCH_QUERY_MAX_LENGTH: closure_8,
} = CollectiblesShopConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5299);
let closure_12 = createStyles.createStyles((paddingTop) => {
  const obj = {
    container: { flex: 1 },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: nativeDefault.space.PX_12,
      paddingTop,
      paddingBottom: nativeDefault.space.PX_8,
      paddingHorizontal: nativeDefault.space.PX_16,
    },
    searchField: { flex: 1 },
  };
  return obj;
});
function CollectiblesShopSearchContent(sessionId) {
  sessionId = sessionId.sessionId;
  let filterState;
  const stackNavigation = sessionId(filterState[16]).useStackNavigation();
  const tmp2 = closure_12(stackNavigation(filterState[17])().top);
  let obj = sessionId(filterState[16]);
  const collectiblesShopSearchRequests = sessionId(filterState[18]).useCollectiblesShopSearchRequests();
  let obj2 = sessionId(filterState[18]);
  filterState = sessionId(filterState[8]).useFilterState((onSetSearchQuery) => onSetSearchQuery.onSetSearchQuery);
  const tmp5 = stackNavigation(filterState[19])();
  noop = tmp5;
  const intl = sessionId(filterState[13]).intl;
  const stringResult = intl.string(sessionId(filterState[13]).t.arz34K);
  c4 = stringResult;
  const obj3 = sessionId(filterState[8]);
  const filterState1 = sessionId(filterState[8]).useFilterState((searchQuery) => searchQuery.searchQuery);
  noop.useRef(null);
  const ref = noop.useRef(false);
  const maxLength = noop.useCallback((arg0) => {
    const current = ref.current;
    if (tmp) {
      closure_7.current = true;
      current.setText(arg0);
      closure_7.current = false;
    }
    tmp = null != current && current.getText() !== arg0;
  }, []);
  items = [filterState1, maxLength];
  const effect = noop.useEffect(() => {
    callback(filterState1);
  }, items);
  const items1 = [stackNavigation, sessionId];
  const effect1 = noop.useEffect(
    () =>
      stackNavigation.addListener("beforeRemove", () => {
        stackNavigation(filterState[7]).track(constants.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
          collectibles_shop_session_id,
          cta_name: filterState1.SEARCH_BACK,
          page_type: "search",
          tile_type: ref.SEARCH,
        });
      }),
    items1,
  );
  const items2 = [sessionId, stringResult];
  const items3 = [filterState, maxLength, tmp5];
  const callback1 = noop.useCallback(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
      collectibles_shop_session_id: sessionId,
      cta_name: constants.SEARCH_BAR,
      page_type: "search",
      tile_type: constants2.SEARCH,
    });
    const obj2 = {
      collectibles_shop_session_id: sessionId,
      cta_name: constants.SEARCH_BAR,
      page_type: "search",
      tile_type: constants2.SEARCH,
    };
    AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_STARTED, {
      collectibles_shop_session_id: sessionId,
      placeholder_text,
    });
  }, items2);
  const items4 = [stackNavigation];
  const callback2 = noop.useCallback((nativeEvent) => {
    const trimmed = nativeEvent.nativeEvent.text.trim();
    closure_3(trimmed, constants3.ENTER, v1.v4(), true);
    callback(trimmed);
    filterState(trimmed);
  }, items3);
  const items5 = [filterState, sessionId];
  const callback3 = noop.useCallback(() => {
    stackNavigation.goBack();
  }, items4);
  const obj5 = { style: tmp2.container, children: null };
  const obj6 = { style: tmp2.topRow, children: null };
  const callback4 = noop.useCallback(() => {
    if (!ref.current) {
      const obj2 = {
        collectibles_shop_session_id: sessionId,
        cta_name: constants.SEARCH_BAR_CLEAR,
        page_type: "search",
        tile_type: constants2.SEARCH,
      };
      AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      filterState("");
    }
  }, items5);
  const obj7 = { variant: "tertiary", size: "md", accessibilityLabel: null, icon: null, onPress: null };
  const intl2 = sessionId(filterState[13]).intl;
  obj7.accessibilityLabel = intl2.string(sessionId(filterState[13]).t["13/7kX"]);
  obj7.icon = closure_10(sessionId(filterState[21]).ArrowLargeLeftIcon, {
    size: "md",
    color: "redesign-button-tertiary-text",
  });
  obj7.onPress = callback3;
  const items6 = [closure_10(sessionId(filterState[12]).IconButton, obj7), ,];
  const obj8 = {
    style: tmp2.searchField,
    children: closure_10(sessionId(filterState[22]).SearchBar, {
      ref,
      size: "md",
      placeholder: stringResult,
      accessibilityLabel: stringResult,
      maxLength,
      onFocus: callback1,
      onSubmitEditing: callback2,
      onClear: callback4,
    }),
  };
  items6[1] = closure_10(c4, obj8);
  items6[2] = closure_10(CollectiblesShopSearchFilterButton, { sessionId });
  obj6.children = items6;
  const items7 = [closure_11(c4, obj6), closure_10(stackNavigation(filterState[23]), {})];
  obj5.children = items7;
  return closure_11(c4, obj5);
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default(shopSessionId) {
  shopSessionId = undefined;
  if (shopSessionId == null) {
    shopSessionId = tmp2(v1.v4);
  }
  items = [shopSessionId];
  const memo = noop.useMemo(() => ({ sessionId: shopSessionId }), items);
  tmp2 = useInitialValueDefault;
  return refs(CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider, {
    newValue: memo,
    children: refs(CollectiblesShopSearchContent, { sessionId: shopSessionId }),
  });
}
