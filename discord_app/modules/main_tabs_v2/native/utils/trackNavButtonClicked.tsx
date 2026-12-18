// discord_app/modules/main_tabs_v2/native/utils/trackNavButtonClicked.tsx
import Constants from "../../../../Constants.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/utils/trackNavButtonClicked.tsx");

export default function trackNavButtonClicked(badgeCount) {
  let num = badgeCount.badgeCount;
  ({ location: _location, button } = badgeCount);
  if (num === undefined) {
    num = 0;
  }
  let flag = badgeCount.hasDotBadge;
  if (flag === undefined) {
    flag = false;
  }
  let str = badgeCount.gesture;
  if (str === undefined) {
    str = "tap";
  }
  let str2 = "count";
  if (num <= 0) {
    let str3 = "none";
    if (flag) {
      str3 = "dot";
    }
    str2 = str3;
  }
  const obj2 = { location_stack: null, button, badge_type: str2 };
  items = [_location];
  obj2.location_stack = items;
  let tmp = "count" === str2;
  if (tmp) {
    const obj3 = { badge_count: num };
    tmp = obj3;
  }
  const merged = Object.assign(tmp);
  obj2.gesture = str;
  AnalyticsUtilsDefault.track(AnalyticEvents.NAV_BUTTON_CLICKED, obj2);
}
