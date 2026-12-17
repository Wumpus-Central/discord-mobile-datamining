// discord_app/modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2700 from "../../Waterwheels.messages.js";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useRelativeTimestamp from "../../../notification_center/useRelativeTimestamp.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function AnnouncementTimestamp(timestamp) {
  const children = useRelativeTimestamp.useRelativeTimestamp({ timestamp: timestamp.timestamp });
  return React5(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children });
}
function AnnouncementBody(arg0) {
  ({ body, onExpand: require } = arg0);
  expanded = undefined;
  closure_2 = undefined;
  [expanded, closure_2] = noop.useState(false);
  const tmp4 = _slicedToArray(noop.useState(false), 2);
  closure_3 = tmp4[1];
  const tmp5Result = React5(Text_Text.Text, {
    variant: "body-md/normal",
    color: "text-subtle",
    lineClamp: 3,
    children: body,
  });
  const obj = {
    style: closure_10().measurement,
    pointerEvents: "none",
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: React5(Text_Text.Text, {
      variant: "body-md/normal",
      color: "text-subtle",
      onTextLayout(nativeEvent) {
        return closure_3(nativeEvent.nativeEvent.lines.length > 3);
      },
      children: body,
    }),
  };
  items = [React5(timestampProducer, obj)];
  if (!tmp4[0]) {
    const obj3 = { children: null };
    items[1] = tmp5Result;
    obj3.children = items;
    return React6(timestampProducer, obj3);
  } else {
    const intl = util.intl;
    let obj4 = { body, action: null };
    const intl2 = util.intl;
    const t = {
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityState: null,
      onPress: null,
      children: null,
    };
    obj4.action = intl2.string(expanded ? t["6MwJo/"] : t.lBeKY2);
    t.accessibilityLabel = intl.formatToPlainString(_modDef2700.P3IwIo, obj4);
    obj4 = { expanded };
    t.accessibilityState = obj4;
    t.onPress = function handlePress() {
      if (!first) {
        require();
      }
      closure_2(!first);
    };
    t.children = tmp5Result;
    React5(hasOwnProperty, t);
    const tmp13 = expanded ? t["6MwJo/"] : t.lBeKY2;
  }
  const obj2 = {
    variant: "body-md/normal",
    color: "text-subtle",
    onTextLayout(nativeEvent) {
      return closure_3(nativeEvent.nativeEvent.lines.length > 3);
    },
    children: body,
  };
  const tmp = closure_10();
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, View: closure_6, StyleSheet } = get_ActivityIndicator);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const diff = nativeDefault.radii.md - nativeDefault.space.PX_4 / 2;
let result = nativeDefault.space.PX_4 / 2;
const createStyles = fn(5315);
let obj2 = {
  row: {
    paddingTop: nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_12,
    gap: nativeDefault.space.PX_8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  header: null,
  identity: null,
  icon: null,
  copy: null,
  title: null,
  name: null,
  badgeContainer: null,
  badge: null,
  subtitle: null,
  body: null,
  measurement: null,
};
let obj3 = {
  paddingTop: nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingBottom: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.identity = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let size = {
  width: nativeDefault.space.PX_40,
  height: nativeDefault.space.PX_40,
  borderRadius: diff,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.icon = size;
let obj5 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.copy = { flex: 1, minWidth: 0, marginRight: nativeDefault.space.PX_4 };
let obj6 = { flex: 1, minWidth: 0, marginRight: nativeDefault.space.PX_4 };
obj2.title = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.name = { flexShrink: 1, minWidth: 0 };
obj2.badgeContainer = { flexShrink: 0, marginLeft: -result };
const size1 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj2.badge = size1;
let obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.subtitle = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.body = {
  marginLeft: nativeDefault.space.PX_40 + nativeDefault.space.PX_12,
  marginTop: nativeDefault.space.PX_4,
  gap: nativeDefault.space.PX_8,
};
obj2.measurement = { position: "absolute", left: 0, right: 0, opacity: 0 };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx");

export default function DiscoverAnnouncementCard(announcement) {
  announcement = announcement.announcement;
  ({ action, onProfileOpen, onExpand } = announcement);
  let tmp = closure_10();
  const title = announcement.title;
  ({ channelName, timestamp } = announcement);
  items = [, , ,];
  ({ guildId: arr[0], guildVerified: arr[1], guildPartnered: arr[2] } = announcement);
  items[3] = title;
  const memo = noop.useMemo(() => {
    set = new Set();
    if (announcement.guildVerified) {
      set.add(GuildFeatures.VERIFIED);
    }
    if (announcement.guildPartnered) {
      set.add(GuildFeatures.PARTNERED);
    }
    let result = null;
    if (0 !== set.size) {
      const obj = { id: announcement.guildId, name: title, icon: null, features: set };
      result = GuildRecordUtils.constructFromPartialGuildRecord(obj);
    }
    return result;
  }, items);
  let obj = { style: tmp.row, children: null };
  let obj2 = { style: tmp.header, children: null };
  const obj3 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityHint: null,
    onPress: null,
    children: null,
  };
  const items1 = [title, , ,];
  if (null == memo) {
    items1[1] = null;
    items1[2] = channelName;
    let formatResult = null;
    if (null != channelName) {
      formatResult = null;
      if (null != timestamp) {
        formatResult = title(2177)(timestamp).format("LLL");
        const obj4 = title(2177)(timestamp);
      }
    }
    items1[3] = formatResult;
    const found = items1.filter((item) => {
      let tmp = null != item;
      if (tmp) {
        tmp = "" !== item;
      }
      return tmp;
    });
    obj3.accessibilityLabel = found.join(", ");
    const intl3 = announcement(1114).intl;
    obj3.accessibilityHint = intl3.string(title(2700).nkweXX);
    obj3.onPress = onProfileOpen;
    if (null != announcement.iconUrl) {
      const obj5 = { accessible: false, source: null, style: null };
      const obj6 = { uri: announcement.iconUrl };
      obj5.source = obj6;
      obj5.style = tmp.icon;
      let tmp20 = closure_8(tmp18(6042), obj5);
      let tmp19 = closure_8;
    } else {
      tmp19 = closure_8;
      const obj7 = { style: tmp.icon };
      tmp20 = closure_8(closure_6, obj7);
    }
    const items2 = [tmp20];
    const obj8 = { style: tmp.copy, children: null };
    const obj9 = { style: tmp.title, children: null };
    const obj10 = {
      variant: "heading-sm/semibold",
      color: "text-strong",
      lineClamp: 1,
      style: tmp.name,
      children: title,
    };
    const items3 = [tmp19(announcement(5846).Heading, obj10), ,];
    let tmp19Result = null;
    if (null != memo) {
      const obj11 = { accessible: false, style: tmp.badgeContainer, children: null };
      const obj12 = { guild: memo, style: tmp.badge };
      obj11.children = tmp19(tmp18(9483), obj12);
      tmp19Result = tmp19(closure_6, obj11);
    }
    items3[1] = tmp19Result;
    const obj13 = { size: "xxs", color: title(575).colors.ICON_SUBTLE, accessible: false };
    items3[2] = tmp19(announcement(7805).ChevronSmallRightIcon, obj13);
    obj9.children = items3;
    const items4 = [closure_9(closure_6, obj9)];
    let tmp3Result = null;
    if (null != channelName) {
      const obj14 = { style: tmp.subtitle, children: null };
      const obj15 = { size: "xxs", color: tmp18(575).colors.ICON_MUTED, accessible: false };
      const items5 = [tmp19(tmp16(6904).AnnouncementsIcon, obj15), ,];
      const obj16 = {
        variant: "body-sm/medium",
        color: "text-muted",
        lineClamp: 1,
        style: tmp.name,
        children: channelName,
      };
      items5[1] = tmp19(tmp16(5846).Text, obj16);
      let tmp19Result2 = null;
      if (null != timestamp) {
        const obj17 = { timestamp };
        tmp19Result2 = tmp19(AnnouncementTimestamp, obj17);
      }
      items5[2] = tmp19Result2;
      obj14.children = items5;
      tmp3Result = closure_9(closure_6, obj14);
    }
    items4[1] = tmp3Result;
    obj8.children = items4;
    items2[1] = closure_9(closure_6, obj8);
    obj3.children = items2;
    const items6 = [closure_9(tmp5, obj3), action];
    obj2.children = items6;
    const items7 = [closure_9(closure_6, obj2)];
    const obj18 = { style: tmp.body, children: null };
    const obj19 = { body: announcement.body, onExpand };
    obj18.children = tmp19(AnnouncementBody, obj19);
    items7[1] = tmp19(closure_6, obj18);
    obj.children = items7;
    return closure_9(closure_6, obj);
  } else {
    const guildVerified = announcement.guildVerified;
    if (!guildVerified) {
      const intl = announcement(1114).intl;
      const string = intl.string;
      const t = announcement(1114).t;
      if (guildVerified) {
        let stringResult = string(t.iCehw9);
      } else {
        stringResult = string(t.hfYfEE);
      }
    }
    const intl2 = announcement(1114).intl;
    stringResult = intl2.string(announcement(1114).t["TX+iFC"]);
  }
}
