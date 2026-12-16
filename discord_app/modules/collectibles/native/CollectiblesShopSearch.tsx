// discord_app/modules/collectibles/native/CollectiblesShopSearch.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import v1 from "../../../../_runtime/01272_v1.js";
import useInitialValueDefault from "../../../hooks/useInitialValue.tsx";
import CollectiblesAnalyticsContext from "../CollectiblesAnalyticsContext.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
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
const createStyles = fn(5310);
let closure_12 = createStyles.createStyles((paddingTop) => {
  const obj = {
    container: { flex: 1 },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: nativeDefault.space.PX_8,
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
  const stackNavigation = sessionId(filterState[8]).useStackNavigation();
  const tmp2 = closure_12(stackNavigation(filterState[9])().top);
  let obj = sessionId(filterState[8]);
  const collectiblesShopSearchRequests = sessionId(filterState[10]).useCollectiblesShopSearchRequests();
  let obj2 = sessionId(filterState[10]);
  filterState = sessionId(filterState[11]).useFilterState((onSetSearchQuery) => onSetSearchQuery.onSetSearchQuery);
  const tmp5 = stackNavigation(filterState[12])();
  noop = tmp5;
  const intl = sessionId(filterState[13]).intl;
  const stringResult = intl.string(sessionId(filterState[13]).t.arz34K);
  c4 = stringResult;
  items = [stackNavigation, sessionId];
  const effect = noop.useEffect(
    () =>
      stackNavigation.addListener("beforeRemove", () => {
        stackNavigation(filterState[7]).track(constants3.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
          collectibles_shop_session_id,
          cta_name: constants.SEARCH_BACK,
          page_type: "search",
          tile_type: constants2.SEARCH,
        });
      }),
    items,
  );
  const items1 = [sessionId, stringResult];
  const items2 = [filterState, tmp5];
  const callback = noop.useCallback(() => {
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
  }, items1);
  const items3 = [stackNavigation];
  const callback1 = noop.useCallback((nativeEvent) => {
    const trimmed = nativeEvent.nativeEvent.text.trim();
    closure_3(trimmed, constants3.ENTER, v1.v4(), true);
    filterState(trimmed);
  }, items2);
  const items4 = [filterState, sessionId];
  const callback2 = noop.useCallback(() => {
    stackNavigation.goBack();
  }, items3);
  const obj4 = { style: tmp2.container, children: null };
  const obj5 = { style: tmp2.topRow, children: null };
  const callback3 = noop.useCallback(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
      collectibles_shop_session_id: sessionId,
      cta_name: constants.SEARCH_BAR_CLEAR,
      page_type: "search",
      tile_type: constants2.SEARCH,
    });
    filterState("");
  }, items4);
  const obj6 = { variant: "tertiary", size: "md", accessibilityLabel: null, icon: null, onPress: null };
  const intl2 = sessionId(filterState[13]).intl;
  obj6.accessibilityLabel = intl2.string(sessionId(filterState[13]).t["13/7kX"]);
  obj6.icon = closure_10(sessionId(filterState[16]).ArrowLargeLeftIcon, {
    size: "md",
    color: "redesign-button-tertiary-text",
  });
  obj6.onPress = callback2;
  const items5 = [closure_10(sessionId(filterState[15]).IconButton, obj6)];
  const obj7 = {
    style: tmp2.searchField,
    children: closure_10(sessionId(filterState[17]).SearchBar, {
      size: "md",
      autoFocus: true,
      placeholder: stringResult,
      accessibilityLabel: stringResult,
      maxLength,
      onFocus: callback,
      onSubmitEditing: callback1,
      onClear: callback3,
    }),
  };
  items5[1] = closure_10(c4, obj7);
  obj5.children = items5;
  const items6 = [closure_11(c4, obj5), closure_10(stackNavigation(filterState[18]), {})];
  obj4.children = items6;
  return closure_11(c4, obj4);
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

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
