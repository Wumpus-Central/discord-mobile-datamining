// discord_app/modules/search/managers/AbstractSearchSessionAnalyticsManager.tsx
import v1 from "../../../../_runtime/01271_v1.js";
import isSupportedSearchContext from "../../intelligence_layer/search/isSupportedSearchContext.tsx";
import SearchUtils from "../SearchUtils.tsx";
import SearchMessageResultsAnalyticsManagerDefault from "SearchMessageResultsAnalyticsManager.tsx";
import SmartSearchExperiments from "../../intelligence_layer/search/SmartSearchExperiments.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/search/managers/AbstractSearchSessionAnalyticsManager.tsx");
class AbstractSearchSessionAnalyticsManager {
  constructor() {
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    map = new Map();
    obj.sessions = map;
    set = new Set();
    obj.listeners = set;
    tmp4 = new closure_1(closure_2[1])();
    obj.messageResults = tmp4;
    obj.subscribe = function subscribe(arg0) {
      closure_0 = arg0;
      let listeners = closure_0.listeners;
      listeners.add(arg0);
      return () => {
        const listeners = obj.listeners;
        listeners.delete(closure_0);
      };
    };
    return obj;
  }
}
const prototype = AbstractSearchSessionAnalyticsManager.prototype;
prototype["getSession"] = function getSession(searchContext) {
  const sessions = this.sessions;
  value = sessions.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["setSession"] = function setSession(searchContext, arg1) {
  const self = this;
  const searchContextId = SearchUtils.getSearchContextId(searchContext);
  const sessions = this.sessions;
  value = sessions.get(searchContextId);
  if (value == null) {
    const obj2 = { sessionId: v1.v4(), searchQueryId: null };
    value = obj2;
    const tmpResult = v1;
  }
  const sessions2 = self.sessions;
  const merged = Object.assign(value);
  const merged1 = Object.assign(arg1);
  const result = sessions2.set(searchContextId, {});
  const listeners = self.listeners;
  const item = listeners.forEach((fn) => fn());
  const obj3 = {};
};
prototype["deleteSession"] = function deleteSession(searchContext) {
  const sessions = this.sessions;
  sessions.delete(SearchUtils.getSearchContextId(searchContext));
  const listeners = this.listeners;
  const item = listeners.forEach((fn) => fn());
};
prototype["getSessionId"] = function getSessionId(arg0) {
  const session = this.getSession(arg0);
  let sessionId;
  if (session != null) {
    sessionId = session.sessionId;
  }
  if (sessionId == null) {
    sessionId = null;
  }
  return sessionId;
};
prototype["getQueryId"] = function getQueryId(arg0) {
  const session = this.getSession(arg0);
  let searchQueryId;
  if (session != null) {
    searchQueryId = session.searchQueryId;
  }
  if (searchQueryId == null) {
    searchQueryId = null;
  }
  return searchQueryId;
};
prototype["refreshQueryId"] = function refreshQueryId(searchContext) {
  this.messageResults.resetQuery(searchContext);
  const obj = { searchQueryId: v1.v4() };
  this.setSession(searchContext, obj);
};
prototype["initialize"] = function initialize(guildId) {
  const substr = [...arguments].slice();
  let enabled = isSupportedSearchContext.isSupportedSearchContext(guildId);
  if (enabled) {
    enabled = SmartSearchExperiments.guildIsDiscoverable(guildId.guildId);
    const tmp2Result = SmartSearchExperiments;
  }
  if (enabled) {
    const NlpSearchGuildExperiment = SmartSearchExperiments.NlpSearchGuildExperiment;
    const obj2 = { guildId: guildId.guildId, location: "guild_search_opened" };
    enabled = NlpSearchGuildExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
  }
  if (enabled) {
    const NlpSearchUserExperiment = SmartSearchExperiments.NlpSearchUserExperiment;
    const config = NlpSearchUserExperiment.getConfig({ location: "guild_search_opened" });
  }
  this.messageResults.resetQuery(guildId);
  items = [guildId, ...substr];
  this._initialize.apply(items);
  const obj3 = { sessionId: null, searchQueryId: null };
  const messageResults = this.messageResults;
  obj3.sessionId = v1.v4();
  this.setSession(guildId, obj3);
  const tmp2Result2 = v1;
};
prototype["terminate"] = function terminate(guildId) {
  this.messageResults.resetQuery(guildId);
  this._terminate(guildId);
  this.deleteSession(guildId);
};
prototype["transferSession"] = function transferSession(guildId, searchContext) {
  const self = this;
  this.messageResults.resetQuery(guildId);
  this._transferSession(guildId, searchContext);
  let session = this.getSession(guildId);
  const sessions = this.sessions;
  const searchContextId = SearchUtils.getSearchContextId(searchContext);
  if (session == null) {
    const obj2 = { sessionId: v1.v4(), searchQueryId: null };
    session = obj2;
    const tmp4Result = v1;
  }
  const result = sessions.set(searchContextId, session);
  self.deleteSession(guildId);
  const messageResults = this.messageResults;
};

export default AbstractSearchSessionAnalyticsManager;
