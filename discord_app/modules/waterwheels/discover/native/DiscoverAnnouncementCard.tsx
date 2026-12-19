// discord_app/modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import GuildRecordUtils from "../../../../utils/GuildRecordUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useRelativeTimestamp from "../../../notification_center/useRelativeTimestamp.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function AnnouncementTimestamp(timestamp) {
  const children = useRelativeTimestamp.useRelativeTimestamp({ timestamp: timestamp.timestamp });
  return metroImportDefault(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children });
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const GuildFeatures = fn(1071).GuildFeatures;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const diff = nativeDefault.radii.md - nativeDefault.space.PX_4 / 2;
let result = nativeDefault.space.PX_4 / 2;
const createStyles = fn(5299);
let obj2 = {
  row: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE },
  header: { flexDirection: "row", alignItems: "stretch" },
  identity: null,
  action: null,
  icon: null,
  copy: null,
  title: null,
  name: null,
  badgeContainer: null,
  badge: null,
  subtitle: null,
  body: null,
  bodyText: null,
};
let obj3 = { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.identity = {
  flex: 1,
  minWidth: 0,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingTop: nativeDefault.space.PX_16,
  paddingStart: nativeDefault.space.PX_16,
  paddingEnd: nativeDefault.space.PX_12,
};
let obj4 = {
  flex: 1,
  minWidth: 0,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingTop: nativeDefault.space.PX_16,
  paddingStart: nativeDefault.space.PX_16,
  paddingEnd: nativeDefault.space.PX_12,
};
obj2.action = {
  paddingTop: nativeDefault.space.PX_16,
  paddingEnd: nativeDefault.space.PX_16,
  justifyContent: "center",
};
let size = {
  width: nativeDefault.space.PX_40,
  height: nativeDefault.space.PX_40,
  borderRadius: diff,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.icon = size;
let obj5 = { paddingTop: nativeDefault.space.PX_16, paddingEnd: nativeDefault.space.PX_16, justifyContent: "center" };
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
  paddingStart: nativeDefault.space.PX_16,
  paddingEnd: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_12,
  paddingBottom: nativeDefault.space.PX_12,
};
let obj9 = {
  paddingStart: nativeDefault.space.PX_16,
  paddingEnd: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_12,
  paddingBottom: nativeDefault.space.PX_12,
};
obj2.bodyText = { marginStart: nativeDefault.space.PX_40 + nativeDefault.space.PX_12 };
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverAnnouncementCard.tsx");

export default function DiscoverAnnouncementCard(announcement) {
  announcement = announcement.announcement;
  const onProfileOpen = announcement.onProfileOpen;
  let tmp = closure_9();
  const title = announcement.title;
  ({ body, channelName, timestamp } = announcement);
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
  const items1 = [title, , , ,];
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
    items1[4] = body;
    const found = items1.filter((item) => {
      let tmp = null != item;
      if (tmp) {
        tmp = "" !== item;
      }
      return tmp;
    });
    obj3.accessibilityLabel = found.join(", ");
    const intl3 = announcement(1114).intl;
    obj3.accessibilityHint = intl3.string(title(2710).nkweXX);
    obj3.onPress = onProfileOpen;
    if (null != announcement.iconUrl) {
      const obj5 = { accessible: false, source: null, style: null };
      const obj6 = { uri: announcement.iconUrl };
      obj5.source = obj6;
      obj5.style = tmp.icon;
      let tmp20 = closure_7(tmp18(6023), obj5);
      let tmp19 = closure_7;
    } else {
      tmp19 = closure_7;
      const obj7 = { style: tmp.icon };
      tmp20 = closure_7(closure_5, obj7);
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
    const items3 = [tmp19(announcement(5827).Heading, obj10)];
    let tmp19Result = null;
    if (null != memo) {
      const obj11 = { accessible: false, style: tmp.badgeContainer, children: null };
      const obj12 = { guild: memo, style: tmp.badge };
      obj11.children = tmp19(tmp18(9471), obj12);
      tmp19Result = tmp19(closure_5, obj11);
    }
    items3[1] = tmp19Result;
    obj9.children = items3;
    const items4 = [closure_8(closure_5, obj9)];
    let tmp3Result = null;
    if (null != channelName) {
      const obj13 = { style: tmp.subtitle, children: null };
      const obj14 = { size: "xxs", color: tmp18(575).colors.ICON_MUTED, accessible: false };
      const items5 = [tmp19(tmp16(6886).AnnouncementsIcon, obj14), ,];
      const obj15 = {
        variant: "body-sm/medium",
        color: "text-muted",
        lineClamp: 1,
        style: tmp.name,
        children: channelName,
      };
      items5[1] = tmp19(tmp16(5827).Text, obj15);
      let tmp19Result2 = null;
      if (null != timestamp) {
        const obj16 = { timestamp };
        tmp19Result2 = tmp19(AnnouncementTimestamp, obj16);
      }
      items5[2] = tmp19Result2;
      obj13.children = items5;
      tmp3Result = closure_8(closure_5, obj13);
    }
    items4[1] = tmp3Result;
    obj8.children = items4;
    items2[1] = closure_8(closure_5, obj8);
    obj3.children = items2;
    const items6 = [closure_8(closure_4, obj3)];
    const obj17 = { style: tmp.action, children: announcement.action };
    items6[1] = tmp19(closure_5, obj17);
    obj2.children = items6;
    const items7 = [closure_8(closure_5, obj2)];
    const obj18 = {
      style: tmp.body,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      onPress: onProfileOpen,
      children: null,
    };
    const obj19 = {
      variant: "body-md/normal",
      color: "text-subtle",
      lineClamp: 3,
      style: tmp.bodyText,
      children: body,
    };
    obj18.children = tmp19(announcement(5827).Text, obj19);
    items7[1] = tmp19(closure_4, obj18);
    obj.children = items7;
    return closure_8(closure_5, obj);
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
