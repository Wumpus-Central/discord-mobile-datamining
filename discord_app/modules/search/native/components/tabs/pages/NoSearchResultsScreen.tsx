// discord_app/modules/search/native/components/tabs/pages/NoSearchResultsScreen.tsx
import SmartSearchUtils from "../../../../../intelligence_layer/search/SmartSearchUtils.tsx";
import TrackingDefault from "../../../tracking/Tracking.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import SearchQueryStore from "../../../stores/SearchQueryStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/NoSearchResultsScreen.tsx");

export default function NoSearchResultsScreen(searchContext) {
  searchContext = searchContext.searchContext;
  const contextualProperties = searchContext.contextualProperties;
  let stateFromStores;
  items = [SearchQueryStore];
  const items1 = [searchContext];
  stateFromStores = searchContext(stateFromStores[3]).useStateFromStores(
    items,
    () => SearchQueryStore.getSearchResultsQuery(searchContext),
    items1,
  );
  const items2 = [searchContext, stateFromStores];
  const memo = noop.useMemo(() => SmartSearchUtils.getSmartSearchQuery(searchContext, stateFromStores), items2);
  const obj = searchContext(stateFromStores[3]);
  const smartSearchStatus = searchContext(stateFromStores[5]).useSmartSearchStatus(memo);
  const obj3 = searchContext(stateFromStores[5]);
  let guildId;
  if (memo != null) {
    guildId = memo.guildId;
  }
  const isNlpSearchEnabled = searchContext(stateFromStores[6]).useIsNlpSearchEnabled(guildId, "fetch_answer");
  const obj5 = {
    searchContext,
    session: null,
    renderedQueryId: null,
    queryString: null,
    isVisible: true,
    hasValidResults: false,
    hasKeywordResults: false,
    smartSearchStatus: null,
  };
  const obj4 = searchContext(stateFromStores[6]);
  obj5.session = contextualProperties(stateFromStores[8]);
  obj5.queryString = stateFromStores;
  let tmp10 = null;
  if (isNlpSearchEnabled) {
    tmp10 = null;
    if (null != memo) {
      tmp10 = smartSearchStatus;
    }
  }
  obj5.smartSearchStatus = tmp10;
  contextualProperties(stateFromStores[7])(obj5);
  const items3 = [searchContext, contextualProperties];
  const effect = noop.useEffect(() => {
    const result = TrackingDefault.trackSearchEmptyResult({ searchContext, contextualProperties });
  }, items3);
  if (null != memo) {
    if (tmpResult.isSmartSearchEmptyOrErrored(smartSearchStatus)) {
      const obj6 = { smartSearchQuery: memo };
      let tmp14 = jsx(tmp8(tmp2[10]), { smartSearchQuery: memo });
    }
    return tmp14;
  }
  const obj7 = { text: null };
  const tmp9 = contextualProperties(stateFromStores[7]);
  const intl = tmp(tmp2[12]).intl;
  obj7.text = intl.string(searchContext(stateFromStores[12]).t.V6nAfF);
  tmp14 = jsx(contextualProperties(stateFromStores[11]), { text: null });
  const tmp8Result = contextualProperties(stateFromStores[11]);
}
