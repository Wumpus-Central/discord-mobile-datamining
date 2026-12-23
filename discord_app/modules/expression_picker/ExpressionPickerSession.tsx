// discord_app/modules/expression_picker/ExpressionPickerSession.tsx
import v1 from "../../../_runtime/01273_v1.js";
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import noop from "../../../_runtime/metro/00019__.js";

require = fn;
function endExpressionPickerSession() {
  if (null != obj2) {
    const _Date = Date;
    const timestamp = Date.now();
    obj2 = AppAnalyticsUtilsDefault;
    const obj4 = {
      location: obj2.location,
      close_reason: null,
      duration_ms: null,
      num_selections: null,
      tabs_visited: null,
      did_search: null,
      opened_tab: null,
      tab: null,
    };
    if (null != obj2.closeReason) {
      let str2 = tmp6.closeReason;
    } else {
      str2 = "other";
      if (null != tmp6.lastSelectionAt) {
        str2 = "other";
        if (timestamp - tmp6.lastSelectionAt <= 1000) {
          str2 = "select";
        }
      }
    }
    obj4.close_reason = str2;
    obj4.duration_ms = timestamp - obj2.openedAt;
    obj4.num_selections = obj2.numSelections;
    obj4.tabs_visited = obj2.tabsVisited.size;
    ({ didSearch: obj3.did_search, openedTab: obj3.opened_tab, tab: obj3.tab } = obj2);
    let tmp = null != tmp6.locationObject;
    if (tmp) {
      const obj = { location_object: tmp6.locationObject };
      tmp = obj;
    }
    const merged = Object.assign(tmp);
    obj2.trackWithMetadata(constants.EXPRESSION_PICKER_CLOSED, obj4);
  }
}
const ExpressionPickerViewType = fn(1230).ExpressionPickerViewType;
const Constants = fn(1071);
({ AnalyticEvents: hasOwnProperty, AnalyticsSections } = Constants);
let obj2 = { section: AnalyticsSections.EMOJI_PICKER_POPOUT };
obj2 = null;
const size = fn(2);
const result = size.fileFinishedImporting("modules/expression_picker/ExpressionPickerSession.tsx");

export const EXPRESSION_PICKER_SESSION_LOCATION = { section: AnalyticsSections.EXPRESSION_PICKER };
export const REACTION_PICKER_SESSION_LOCATION = obj2;
export function beginExpressionPickerSession(EMOJI, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  obj2 = {
    id: v1.v4(),
    openedAt: Date.now(),
    openedTab: EMOJI,
    tab: EMOJI,
    tabsVisited: null,
    didSearch: false,
    searchOriginTab: null,
    numSelections: 0,
    lastSelectionAt: null,
    closeReason: null,
    location: null,
    locationObject: null,
  };
  ({ location: _location, locationObject } = obj);
  items = [EMOJI];
  obj2.tabsVisited = new Set(items);
  obj2.location = _location;
  obj2.locationObject = locationObject;
  return obj2.id;
}
export function getExpressionPickerSessionId() {
  let id;
  if (obj2 != null) {
    id = obj2.id;
  }
  if (id == null) {
    id = null;
  }
  return id;
}
export function getSearchSessionPayload() {
  if (null == obj2) {
    let obj = {};
  } else {
    obj = { search_session_id: obj2.id };
  }
  return obj;
}
export function getSearchResultSelectedPayload() {
  if (null == obj2) {
    let obj = {};
  } else {
    obj = { search_session_id: obj2.id };
    let tmp3 = null != obj2.searchOriginTab;
    if (tmp3) {
      obj2 = { search_origin_tab: null };
      obj2.search_origin_tab = obj2.searchOriginTab;
      tmp3 = obj2;
    }
    const merged = Object.assign(tmp3);
  }
  return obj;
}
export function recordExpressionPickerTab(tab) {
  if (null != obj2) {
    obj2.tab = tab;
    const tabsVisited = obj2.tabsVisited;
    tabsVisited.add(tab);
  }
}
export function recordExpressionPickerSearch() {
  if (null != obj2) {
    obj2.didSearch = true;
    if (obj2.searchOriginTab == null) {
      tmp2.searchOriginTab = obj2.tab;
    }
  }
}
export function recordExpressionPickerSelection() {
  if (null != obj2) {
    obj2.numSelections = obj2.numSelections + 1;
    const _Date = Date;
    obj2.lastSelectionAt = Date.now();
  }
}
export function setExpressionPickerCloseReason(toggle) {
  let tmp = null != obj2;
  if (tmp) {
    tmp = null == obj2.closeReason;
  }
  if (tmp) {
    obj2.closeReason = toggle;
  }
}
export { endExpressionPickerSession };
export function useExpressionPickerSession(tab) {
  tab = tab.tab;
  const hasSearchQuery = tab.hasSearchQuery;
  noop = undefined;
  noop.useRef(tab);
  noop = noop.useRef(tab.location);
  const effect = noop.useEffect(() => {
    let EMOJI = ref.current;
    if (EMOJI == null) {
      EMOJI = ExpressionPickerViewType.EMOJI;
    }
    obj2 = {
      id: v1.v4(),
      openedAt: Date.now(),
      openedTab: EMOJI,
      tab: EMOJI,
      tabsVisited: null,
      didSearch: false,
      searchOriginTab: null,
      numSelections: 0,
      lastSelectionAt: null,
      closeReason: null,
      location: null,
      locationObject: null,
    };
    ({ location: _location, locationObject } = { location: ref2.current });
    items = [EMOJI];
    const obj = { location: ref2.current };
    obj2.tabsVisited = new Set(items);
    obj2.location = _location;
    obj2.locationObject = locationObject;
    return endExpressionPickerSession;
  }, []);
  items = [tab];
  const effect1 = noop.useEffect(() => {
    if (null != tab) {
      if (null != obj2) {
        obj2.tab = tab;
        const tabsVisited = obj2.tabsVisited;
        tabsVisited.add(tab);
      }
    }
  }, items);
  noop.useRef(false);
  const items1 = [hasSearchQuery];
  const effect2 = noop.useEffect(() => {
    if (ref3.current) {
      if (hasSearchQuery) {
        if (null != obj2) {
          obj2.didSearch = true;
          if (obj2.searchOriginTab == null) {
            tmp7.searchOriginTab = obj2.tab;
          }
        }
      } else if (null != obj2) {
        obj2.searchOriginTab = null;
      }
    } else {
      tmp.current = true;
    }
  }, items1);
}
