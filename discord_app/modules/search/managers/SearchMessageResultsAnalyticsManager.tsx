// discord_app/modules/search/managers/SearchMessageResultsAnalyticsManager.tsx
import Constants from "../../../Constants.tsx";
import AppAnalyticsUtilsDefault from "../../app_analytics/AppAnalyticsUtils.tsx";
import SearchUtils from "../SearchUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
let result = size.fileFinishedImporting("modules/search/managers/SearchMessageResultsAnalyticsManager.tsx");
class SearchMessageResultsAnalyticsManager {
  constructor() {
    merged = Object.assign({ states: null });
    map = new Map();
    merged[0] = map;
    return merged;
  }
}
const prototype = SearchMessageResultsAnalyticsManager.prototype;
prototype["getState"] = function getState(searchContext) {
  const searchContextId = SearchUtils.getSearchContextId(searchContext);
  const states = this.states;
  value = states.get(searchContextId);
  if (null == value) {
    const obj2 = {
      isSurfaceActive: false,
      isVisible: false,
      hasValidResults: false,
      properties: null,
      dwell: null,
      didReachCap: false,
    };
    const states2 = this.states;
    const result = states2.set(searchContextId, obj2);
    value = obj2;
  }
  return value;
};
prototype["setSurfaceActive"] = function setSurfaceActive(arg0, stateFromStores) {
  this.update(arg0, { isSurfaceActive: stateFromStores });
};
prototype["setResults"] = function setResults(searchContext, arg1) {
  this.update(searchContext, arg1);
};
prototype["hide"] = function hide(searchContext) {
  const self = this;
  const states = this.states;
  if (states.has(obj.getSearchContextId(searchContext))) {
    self.update(searchContext, { isVisible: false });
  }
};
prototype["resetQuery"] = function resetQuery(guildId) {
  const self = this;
  const states = this.states;
  value = states.get(SearchUtils.getSearchContextId(guildId));
  if (null != value) {
    self.finishDwell(value);
    value.properties = null;
    value.isVisible = false;
    value.hasValidResults = false;
    value.didReachCap = false;
  }
};
prototype["dispose"] = function dispose(searchContext) {
  this.resetQuery(searchContext);
  const states = this.states;
  states.delete(SearchUtils.getSearchContextId(searchContext));
};
prototype["update"] = function update(arg0, properties) {
  const self = this;
  state = this.getState(arg0);
  let tmp2 = state.isSurfaceActive && state.isVisible;
  if (tmp2) {
    tmp2 = null != state.properties;
  }
  properties = state.properties;
  let search_query_id;
  if (properties != null) {
    search_query_id = properties.search_query_id;
  }
  const tmp5 = undefined === properties.properties ? state.properties : properties.properties;
  let search_query_id1;
  if (tmp5 != null) {
    search_query_id1 = tmp5.search_query_id;
  }
  if (search_query_id !== search_query_id1) {
    self.finishDwell(state);
    state.didReachCap = false;
  }
  const merged = Object.assign(state, properties);
  const properties2 = state.properties;
  let tmp11 = !tmp10;
  if (state.isSurfaceActive && state.isVisible && null != properties2) {
    if (tmp2) {
      tmp2 = !tmp7;
    }
    tmp11 = tmp2;
  }
  if (!tmp11) {
    AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.SEARCH_MESSAGE_RESULTS_SHOWN, properties2);
  }
  if (state.isSurfaceActive && state.isVisible && null != properties2) {
    if (state.hasValidResults) {
      if (null != state.dwell) {
        state.dwell.properties = properties2;
      } else if (!state.didReachCap) {
        const obj2 = { startedAt: null, properties: null, timeout: null };
        const _performance = performance;
        obj2.startedAt = performance.now();
        obj2.properties = properties2;
        const _setTimeout = setTimeout;
        obj2.timeout = setTimeout(() => {
          if (state.dwell === obj2) {
            state.didReachCap = true;
            self.finishDwell(state, 10000);
          }
        }, 10000);
        state.dwell = obj2;
      }
    }
  }
  self.finishDwell(state);
  state.didReachCap = false;
};
prototype["finishDwell"] = function finishDwell(state, arg1) {
  const dwell = state.dwell;
  if (null != dwell) {
    let bound = arg1;
    const _clearTimeout = clearTimeout;
    clearTimeout(dwell.timeout);
    state.dwell = null;
    if (arg1 == null) {
      const _Math = Math;
      const _performance = performance;
      bound = Math.min(performance.now() - dwell.startedAt, 10000);
    }
    if (bound >= 500) {
      const obj2 = {};
      const merged = Object.assign(dwell.properties);
      const _Math2 = Math;
      obj2.dwell_duration_ms = Math.round(bound);
      AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.SEARCH_MESSAGE_RESULTS_DWELLED, obj2);
    }
  }
};

export default SearchMessageResultsAnalyticsManager;
