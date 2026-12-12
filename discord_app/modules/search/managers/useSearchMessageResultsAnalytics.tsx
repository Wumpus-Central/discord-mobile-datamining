// discord_app/modules/search/managers/useSearchMessageResultsAnalytics.tsx
import SearchUtils from "../SearchUtils.tsx";
import SmartSearchAnalyticsManagerDefault from "../../intelligence_layer/search/SmartSearchAnalyticsManager.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/managers/useSearchMessageResultsAnalytics.tsx");

export default function useSearchMessageResultsAnalytics(searchContext) {
  searchContext = searchContext.searchContext;
  const session = searchContext.session;
  const renderedQueryId = searchContext.renderedQueryId;
  const queryString = searchContext.queryString;
  const isVisible = searchContext.isVisible;
  const hasValidResults = searchContext.hasValidResults;
  const hasKeywordResults = searchContext.hasKeywordResults;
  const smartSearchStatus = searchContext.smartSearchStatus;
  const syncExternalStore = queryString.useSyncExternalStore(session.subscribe, () => {
    let queryId = null;
    if (null != searchContext) {
      queryId = session.getQueryId(tmp);
    }
    return queryId;
  });
  items = [
    session,
    searchContext,
    syncExternalStore,
    renderedQueryId,
    queryString,
    isVisible,
    hasValidResults,
    smartSearchStatus,
    hasKeywordResults,
  ];
  const layoutEffect = queryString.useLayoutEffect(() => {
    if (null != searchContext) {
      if (null == queryString) {
        items = [];
      } else {
        items = SearchUtils.tokenizeQuery(tmp26);
      }
      let channel_id = SearchUtils.getSearchQueryFromTokens(items).channel_id;
      if (channel_id == null) {
        channel_id = [];
      }
      let tmp7 = isVisible;
      if (isVisible) {
        let tmp9 = null === renderedQueryId;
        if (!tmp9) {
          tmp9 = tmp8 === syncExternalStore;
        }
        tmp7 = tmp9;
      }
      const obj4 = { isVisible: tmp7, hasValidResults, properties: null };
      let tmp13 = null;
      if (null != syncExternalStore) {
        const obj5 = {
          search_query_id: tmp12,
          search_session_id: session.getSessionId(searchContext),
          search_type: searchContext.type,
          search_location: null,
          guild_id: null,
          channel_id: null,
          filter_channel_ids: null,
          num_filter_channels: null,
          parent_suggested_search_id: null,
          smart_search_status: null,
          has_keyword_results: null,
        };
        let _location = session.getLocation(searchContext);
        if (_location == null) {
          _location = null;
        }
        obj5.search_location = _location;
        obj5.guild_id = SearchUtils.getGuildIdFromSearchContext(searchContext);
        obj5.channel_id = SearchUtils.getChannelIdFromSearchContext(searchContext);
        obj5.filter_channel_ids = channel_id;
        obj5.num_filter_channels = channel_id.length;
        const obj8 = SmartSearchAnalyticsManagerDefault;
        obj5.parent_suggested_search_id = obj8.getParentSuggestedSearchId(SearchUtils.getNonTokenQuery(items));
        obj5.smart_search_status = smartSearchStatus;
        obj5.has_keyword_results = hasKeywordResults;
        tmp13 = obj5;
      }
      obj4.properties = tmp13;
      session.messageResults.setResults(searchContext, obj4);
      const messageResults = session.messageResults;
    }
  }, items);
  const items1 = [session, searchContext];
  const layoutEffect1 = queryString.useLayoutEffect(
    () => (null != searchContext ? () => messageResults.messageResults.hide(searchContext) : undefined),
    items1,
  );
}
