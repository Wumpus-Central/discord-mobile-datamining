// === Module 15893: UserProfileActivityBadges ===

// Module 15893 (UserProfileActivityBadges)
import nativeDefault from "native" /* 575 */;
import ActivityTypes from "ActivityTypes" /* 5688 */;
import conjurePresenceActivity from "conjurePresenceActivity" /* 5689 */;
import Text_Text from "Text/Text" /* 5826 */;
import GroupIcon from "GroupIcon" /* 6878 */;
import AppsIcon2 from "AppsIcon" /* 6895 */;
import GameControllerIcon from "GameControllerIcon" /* 7990 */;
import utils from "utils" /* 8775 */;
import isEmbeddedActivityDefault from "isEmbeddedActivity" /* 9445 */;
import TvIcon from "TvIcon" /* 10709 */;
import MusicIcon from "MusicIcon" /* 10714 */;
import TopicsIcon from "TopicsIcon" /* 12321 */;
import HourglassIcon from "HourglassIcon" /* 15191 */;
import shouldShowActivityTimeBarDefault from "shouldShowActivityTimeBar" /* 15895 */;
import Badges from "Badges" /* 15896 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5307);
let closure_6 = createStyles.createStyles({ container: { display: "flex", flexDirection: "row", alignItems: "center", gap: 4 }, bold: { fontWeight: "bold" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileActivityBadges.tsx");

export function TimestampBadge(activity) {
  activity = activity.activity;
  const tmp = closure_6();
  const timestamps = activity.timestamps;
  let start;
  if (timestamps != null) {
    start = timestamps.start;
  }
  if (start == null) {
    start = activity.created_at;
  }
  if (null != start) {
    if (!shouldShowActivityTimeBarDefault(activity)) {
      const timestamps2 = activity.timestamps;
      let end;
      if (timestamps2 != null) {
        end = timestamps2.end;
      }
      const timestamps3 = activity.timestamps;
      let flag;
      if (timestamps3 != null) {
        flag = timestamps3.isCountDown;
      }
      if (flag == null) {
        flag = false;
      }
      let flag2 = flag;
      if (flag) {
        flag2 = null != end;
      }
      if (flag2) {
        flag2 = end > obj.useTimestampTickedNow().now;
      }
      if (flag2 === undefined) {
        flag2 = false;
      }
      if (flag2) {
        let AppsIcon = HourglassIcon.HourglassIcon;
      } else {
        if (!isEmbeddedActivityDefault(activity)) {
          if (!tmp2Result.isConjurePresenceActivity(activity)) {
            if (activity.type === ActivityTypes.ActivityTypes.WATCHING) {
              AppsIcon = TvIcon.TvIcon;
            } else if (activity.type === ActivityTypes.ActivityTypes.LISTENING) {
              AppsIcon = MusicIcon.MusicIcon;
            } else {
              AppsIcon = GameControllerIcon.GameControllerIcon;
            }
          }
          tmp2Result = conjurePresenceActivity;
        }
        AppsIcon = AppsIcon2.AppsIcon;
      }
      const obj2 = { style: tmp.container, children: null };
      const obj3 = { size: "xxs", color: nativeDefault.colors.TEXT_FEEDBACK_POSITIVE };
      items = [React4(AppsIcon, obj3), ];
      const obj4 = { entry: null, style: null };
      const obj5 = { start, end, isCountDown: flag };
      obj4.entry = obj5;
      obj4.style = tmp.bold;
      items[1] = React4(Badges.ActiveTimestamp, obj4);
      obj2.children = items;
      return hasOwnProperty(View, obj2);
    }
  }
  return null;
}
export function PartyBadge(activity) {
  activity = activity.activity;
  if (!isEmbeddedActivityDefault(activity)) {
    if (null != activity.party) {
      const richGameStateBadgeText = utils.getRichGameStateBadgeText(activity.state, activity.party);
      let tmp8 = null;
      if (null != richGameStateBadgeText) {
        const obj = { style: tmp.container, children: null };
        const obj2 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
        items = [React4(GroupIcon.GroupIcon, obj2), ];
        const obj3 = { variant: "body-sm/medium", color: "text-muted", children: richGameStateBadgeText };
        items[1] = React4(Text_Text.Text, obj3);
        obj.children = items;
        tmp8 = hasOwnProperty(View, obj);
      }
      return tmp8;
    }
  }
  return null;
}
export function EpisodeBadge(activity) {
  const tmp = closure_6();
  const assets = activity.activity.assets;
  let large_text;
  if (assets != null) {
    large_text = assets.large_text;
  }
  const episodeBadgeText = utils.getEpisodeBadgeText(large_text);
  let tmp6 = null;
  if (null != episodeBadgeText) {
    const obj2 = { style: tmp.container, children: null };
    const obj3 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED };
    items = [React4(TopicsIcon.TopicsIcon, obj3), ];
    const obj4 = { variant: "body-sm/medium", color: "text-muted", children: episodeBadgeText };
    items[1] = React4(Text_Text.Text, obj4);
    obj2.children = items;
    tmp6 = hasOwnProperty(View, obj2);
  }
  return tmp6;
}