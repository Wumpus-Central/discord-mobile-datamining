// === Module 19684: NoSearchResultsScreen ===

// Module 19684 (NoSearchResultsScreen)
import SmartSearchUtils from "SmartSearchUtils" /* 13325 */;
import TrackingDefault from "Tracking" /* 13344 */;
import noop from "module_19" /* 19 */;
import SearchQueryStore from "SearchQueryStore" /* 13337 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/NoSearchResultsScreen.tsx");

export default function NoSearchResultsScreen(searchContext) {
  searchContext = searchContext.searchContext;
  items = [SearchQueryStore];
  const items1 = [searchContext];
  const stateFromStores = searchContext(504).useStateFromStores(items, () => SearchQueryStore.getSearchResultsQuery(searchContext), items1);
  const items2 = [searchContext, stateFromStores];
  const memo = noop.useMemo(() => SmartSearchUtils.getSmartSearchQuery(searchContext, stateFromStores), items2);
  const obj = searchContext(504);
  const smartSearchStatus = searchContext(19680).useSmartSearchStatus(memo);
  const obj3 = searchContext(19680);
  let guildId;
  if (memo != null) {
    guildId = memo.guildId;
  }
  const isNlpSearchEnabled = searchContext(13348).useIsNlpSearchEnabled(guildId, "fetch_answer");
  const obj5 = { searchContext, session: null, renderedQueryId: null, queryString: null, isVisible: true, hasValidResults: false, hasKeywordResults: false, smartSearchStatus: null };
  const obj4 = searchContext(13348);
  obj5.session = stateFromStores(13345);
  obj5.queryString = stateFromStores;
  let tmp10 = null;
  if (isNlpSearchEnabled) {
    tmp10 = null;
    if (null != memo) {
      tmp10 = smartSearchStatus;
    }
  }
  obj5.smartSearchStatus = tmp10;
  stateFromStores(19664)(obj5);
  const items3 = [searchContext];
  const effect = noop.useEffect(() => {
    const result = TrackingDefault.trackSearchEmptyResult({ searchContext });
  }, items3);
  if (null != memo) {
    if (tmpResult.isSmartSearchEmptyOrErrored(smartSearchStatus)) {
      const obj6 = { smartSearchQuery: memo };
      let tmp14 = jsx(tmp8(19685), { smartSearchQuery: memo });
    }
    return tmp14;
  }
  const obj7 = { text: null };
  const tmp9 = stateFromStores(19664);
  const intl = tmp(1113).intl;
  obj7.text = intl.string(searchContext(1113).t.V6nAfF);
  tmp14 = jsx(stateFromStores(19650), { text: null });
  const tmp8Result = stateFromStores(19650);
};