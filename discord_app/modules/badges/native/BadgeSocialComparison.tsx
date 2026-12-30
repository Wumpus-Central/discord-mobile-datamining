// discord_app/modules/badges/native/BadgeSocialComparison.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import StringUtils from "../../../utils/StringUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import BadgeId from "../../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import BadgeArtImageDefault from "BadgeArtImage.tsx";
import BadgeUtils from "../BadgeUtils.tsx";
import BadgeUnit from "../../../../discord_common/js/shared/shared-constants/BadgeUnit.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import BadgeDirectoryStore from "../BadgeDirectoryStore.tsx";

require = fn;
function getActivityStatCount(badge) {
  const badge_id = badge.badge_id;
  if (tmp3) {
    if (badge.badge_id === BadgeId.BadgeId.GAME_VARIETY) {
      let HOURS = BadgeUnit.BadgeUnit.GAMES;
    } else {
      HOURS = BadgeUnit.BadgeUnit.HOURS;
    }
    const stats = badge.stats;
    value = undefined;
    if (stats != null) {
      const iter = stats.find((unit) => unit.unit === HOURS);
      if (iter != null) {
        value = iter.value;
      }
    }
    let tmp6;
    if (null != value) {
      const _Number = Number;
      if (Number.isFinite(value)) {
        if (value >= 0) {
          tmp6 = value;
        }
      }
    }
    return tmp6;
  }
  tmp3 =
    badge_id === BadgeId.BadgeId.GAME_VARIETY ||
    badge_id === BadgeId.BadgeId.STREAMING ||
    badge_id === BadgeId.BadgeId.GAME_TIME;
}
function EligibleBadgeSocialComparison(arg0) {
  ({ badge, viewerBadge, displayedUserId } = arg0);
  _require = displayedUserId;
  ({ targetUsername, isContentShown } = arg0);
  ({ contentOpacity, viewerTier, displayedTier } = arg0);
  const tmp = closure_8();
  const badgeSocialComparisonMobileEnabled =
    require("BadgeSocialComparisonMobileExperiment").useBadgeSocialComparisonMobileEnabled({
      location: "BadgeSocialComparisonMobile",
    });
  const obj = require("BadgeSocialComparisonMobileExperiment");
  items = [closure_11, contentOpacity];
  _require = undefined;
  [tmp5, tmp6] = items;
  class BadgeSocialComparisonTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items1 = [tmp6];
  BadgeSocialComparisonTsx1.__closure = items1;
  BadgeSocialComparisonTsx1.__workletHash = 17178513634755;
  BadgeSocialComparisonTsx1.__initData = tmp5;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(BadgeSocialComparisonTsx1);
  const obj2 = require("../../../../_runtime/metro/01662__.js");
  const items2 = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items2, () => currentUser.getCurrentUser());
  const tmp2Result = require("initialize");
  const items3 = [UserStore];
  const items4 = [displayedUserId];
  const stateFromStores1 = require("initialize").useStateFromStores(items3, () => UserStore.getUser(c0), items4);
  require("initialize");
  const items5 = [BadgeDirectoryStore, UserStore];
  [][0] = displayedUserId;
  let tmp13Result = null;
  if (badgeSocialComparisonMobileEnabled) {
    tmp13Result = null;
    if (tmp9) {
      const badge_id = badge.badge_id;
      if (!tmp11) {
        const obj3 = { style: null, pointerEvents: null, "aria-hidden": null, children: null };
        const items6 = [tmp.wrapper, animatedStyle];
        obj3.style = items6;
        let str = "none";
        if (isContentShown) {
          str = "auto";
        }
        obj3.pointerEvents = str;
        obj3["aria-hidden"] = !isContentShown;
        const obj4 = { style: tmp.comparison, children: null };
        const obj5 = { badge: viewerBadge, tier: viewerTier, avatarUrl: null, username: null };
        let avatarURL;
        if (stateFromStores != null) {
          avatarURL = stateFromStores.getAvatarURL(undefined, 32, false);
        }
        obj5.avatarUrl = avatarURL;
        const string = tmp2(1114).intl.string;
        class BadgeSocialComparisonTsx1 {
          constructor() {
            obj = { opacity: closure_0.get() };
            return obj;
          }
        }
        const items7 = [closure_6(closure_10, obj5)];
        const obj6 = { badge, tier: displayedTier, avatarUrl: null, username: null };
        let avatarURL1;
        if (stateFromStores1 != null) {
          avatarURL1 = stateFromStores1.getAvatarURL(undefined, 32, false);
        }
        obj6.avatarUrl = avatarURL1;
        if (targetUsername == null) {
          let username;
          if (stateFromStores1 != null) {
            username = stateFromStores1.username;
          }
          targetUsername = username;
        }
        if (targetUsername == null) {
          const intl = tmp2(1114).intl;
          targetUsername = intl.string(tmp2(1114).t.KD6OJJ);
        }
        obj6.username = targetUsername;
        items7[1] = closure_6(closure_10, obj6);
        obj4.children = items7;
        obj3.children = closure_7(View, obj4);
        tmp13Result = closure_6(_modDef1662.View, obj3);
      } else {
        tmp13Result = null;
        if (null != getActivityStatCount(viewerBadge)) {
          tmp13Result = null;
        }
      }
      tmp11 =
        badge_id === tmp2(8980).BadgeId.GAME_VARIETY ||
        badge_id === tmp2(8980).BadgeId.STREAMING ||
        badge_id === tmp2(8980).BadgeId.GAME_TIME;
    }
  }
  return tmp13Result;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj = {
  wrapper: { marginBottom: -nativeDefault.space.PX_12 },
  comparison: null,
  card: null,
  label: null,
  metric: null,
  user: null,
  username: null,
  avatar: null,
};
let obj3 = { marginBottom: -nativeDefault.space.PX_12 };
obj.comparison = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
let obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj.card = {
  flex: 1,
  minWidth: 0,
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
};
obj.label = { width: "100%", alignItems: "center" };
obj.metric = { textAlign: "center" };
let obj5 = {
  flex: 1,
  minWidth: 0,
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
};
obj.user = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_4,
  maxWidth: "100%",
  minWidth: 0,
};
obj.username = { flexShrink: 1, minWidth: 0 };
let size = { width: 16, height: 16, borderRadius: nativeDefault.radii.round };
obj.avatar = size;
let closure_8 = createStyles.createStyles(obj);
let closure_10 = noop.memo(function ComparisonCard(arg0) {
  ({ badge, tier, avatarUrl, username } = arg0);
  const tmp = closure_8();
  let complex_icon_static_url = tier.simple_icon_url;
  if (complex_icon_static_url == null) {
    complex_icon_static_url = tier.simple_icon_raster_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = tier.complex_icon_static_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = badge.simple_icon_url;
  }
  if (complex_icon_static_url == null) {
    complex_icon_static_url = badge.complex_icon_static_url;
  }
  let formatToPlainStringResult;
  if (badge.badge_id === BadgeId.BadgeId.ORB_VOID) {
    const stats = badge.stats;
    value = undefined;
    if (stats != null) {
      const iter = stats.find((unit) => unit.unit === require("BadgeUnit").BadgeUnit.BURNT_ORBS);
      if (iter != null) {
        value = iter.value;
      }
    }
    if (null != value) {
      const intl = util.intl;
      const obj = { count: value };
      formatToPlainStringResult = intl.formatToPlainString(util.t.IMO6EL, obj);
    }
  }
  if (null == formatToPlainStringResult) {
    if (badge.badge_id === BadgeId.BadgeId.PREMIUM_TENURE) {
      if (null != badge.obtained_at) {
        const _Date = Date;
        const date = new Date(badge.obtained_at);
        const _Number = Number;
        if (!Number.isNaN(date.getTime())) {
          const _Date2 = Date;
          const date1 = new Date();
          const uTCFullYear = date1.getUTCFullYear();
          const result = 12 * (uTCFullYear - date.getUTCFullYear());
          const sum = result + date1.getUTCMonth();
          const diff = sum - date.getUTCMonth();
          const _Date3 = Date;
          const date2 = new Date(tmp10);
          date2.setUTCDate(1);
          date2.setUTCMonth(date.getUTCMonth() + diff);
          const _Date4 = Date;
          const _Date5 = Date;
          const uTCFullYear1 = date2.getUTCFullYear();
          const date3 = new Date(Date.UTC(uTCFullYear1, date2.getUTCMonth() + 1, 0));
          const _Math = Math;
          const uTCDate = date3.getUTCDate();
          date2.setUTCDate(Math.min(date.getUTCDate(), uTCDate));
          let diff1 = diff;
          if (date1 < date2) {
            diff1 = diff - 1;
          }
          if (diff1 >= 0) {
            const _Math2 = Math;
            const rounded = Math.floor(diff1 / 12);
            const result1 = diff1 % 12;
            if (rounded <= 0) {
              if (rounded > 0) {
                const intl4 = util.intl;
                const obj2 = { years: rounded };
                let formatToPlainStringResult1 = intl4.formatToPlainString(util.t.PClsrw, obj2);
              } else if (0 < result1) {
                const intl3 = util.intl;
                const obj3 = { months: result1 };
                formatToPlainStringResult1 = intl3.formatToPlainString(util.t.kridzK, obj3);
              } else {
                const intl2 = util.intl;
                formatToPlainStringResult1 = intl2.string(util.t["0GsO43"]);
              }
            }
            const intl5 = util.intl;
            const obj4 = { years: rounded, months: result1 };
            formatToPlainStringResult1 = intl5.formatToPlainString(util.t.X3Qd8c, obj4);
          }
        }
        tmp10 = date;
      }
    }
    formatToPlainStringResult = tmp6;
    if (null == tmp6) {
      const tmp44 = getActivityStatCount(badge);
      if (null == tmp44) {
        if (tmp2Result.isNullOrEmpty(badge.info_label)) {
          let name = tier.milestone_text;
          if (name == null) {
            name = tier.name;
          }
          if (name == null) {
            name = badge.name;
          }
          let info_label = name;
        } else {
          info_label = badge.info_label;
        }
        formatToPlainStringResult = info_label;
        tmp2Result = StringUtils;
      } else {
        const badge_id = badge.badge_id;
        if (BadgeId.BadgeId.GAME_VARIETY === badge_id) {
          const intl7 = util.intl;
          const obj5 = { count: tmp44 };
          formatToPlainStringResult = intl7.formatToPlainString(util.t["r/EUap"], obj5);
        } else {
          const intl6 = util.intl;
          const obj6 = { hours: tmp44 };
          formatToPlainStringResult = intl6.formatToPlainString(util.t.xCjYxK, obj6);
        }
      }
    }
  }
  const obj7 = {
    style: tmp.card,
    accessible: true,
    accessibilityLabel: "" + username + ", " + formatToPlainStringResult,
    children: null,
  };
  let tmp35 = null != complex_icon_static_url;
  if (tmp35) {
    const obj8 = { url: complex_icon_static_url, height: 40 };
    tmp35 = timestampProducer(BadgeArtImageDefault, obj8);
  }
  items = [tmp35];
  const obj9 = { style: tmp.label, children: null };
  const items1 = [
    timestampProducer(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-default",
      lineClamp: 2,
      style: tmp.metric,
      children: formatToPlainStringResult,
    }),
  ];
  const obj11 = { style: tmp.user, children: null };
  let tmp38Result = null != avatarUrl;
  if (tmp38Result) {
    const obj12 = { source: null, style: null, accessible: false, enableAnimation: false };
    const obj13 = { uri: avatarUrl };
    obj12.source = obj13;
    obj12.style = tmp.avatar;
    tmp38Result = timestampProducer(FastImageDefault, obj12);
  }
  const items2 = [
    tmp38Result,
    timestampProducer(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.username,
      children: username,
    }),
  ];
  obj11.children = items2;
  items1[1] = metroImportDefault(View, obj11);
  obj9.children = items1;
  items[1] = metroImportDefault(View, obj9);
  obj7.children = items;
  return metroImportDefault(View, obj7);
});
let closure_11 = {
  code: "(function BadgeSocialComparisonTsx1(){let[contentOpacity]=this.__closure;return{opacity:contentOpacity.get()};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/badges/native/BadgeSocialComparison.tsx");

export default function BadgeSocialComparison(arg0) {
  ({ badge, viewerBadge } = arg0);
  const findTierResult = BadgeUtils.findTier(viewerBadge, viewerBadge.current_tier);
  const findTierResult1 = BadgeUtils.findTier(badge, badge.current_tier);
  let tmp3 = null;
  if (viewerBadge.owned) {
    tmp3 = null;
    if (badge.owned) {
      tmp3 = null;
      if (null != findTierResult) {
        tmp3 = null;
        if (null != findTierResult1) {
          const obj3 = {};
          const merged = Object.assign(arg0);
          obj3.viewerTier = findTierResult;
          obj3.displayedTier = findTierResult1;
          tmp3 = timestampProducer(EligibleBadgeSocialComparison, obj3);
        }
      }
    }
  }
  return tmp3;
}
