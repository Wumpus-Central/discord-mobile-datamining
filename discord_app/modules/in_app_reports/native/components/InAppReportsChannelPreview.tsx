// discord_app/modules/in_app_reports/native/components/InAppReportsChannelPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: { alignSelf: "stretch", marginHorizontal: 16, marginBottom: 16 },
  borderColor: { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY },
  title: { lineHeight: 16, marginBottom: 8 },
  itemContainer: null,
  guildInfo: null,
  guildName: null,
  channelContainer: null,
  channelItem: null,
  channelText: null,
  channelName: null,
  channelNameText: null,
  topic: null,
};
let obj3 = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
obj2.itemContainer = { minHeight: 40, borderRadius: nativeDefault.radii.sm, borderWidth: 1, padding: 8 };
obj2.guildInfo = { display: "flex", flexDirection: "row", alignItems: "center" };
obj2.guildName = { lineHeight: 18, marginStart: 8 };
let obj4 = { minHeight: 40, borderRadius: nativeDefault.radii.sm, borderWidth: 1, padding: 8 };
obj2.channelContainer = { gap: nativeDefault.space.PX_8 };
let obj5 = { gap: nativeDefault.space.PX_8 };
obj2.channelItem = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
};
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
};
obj2.channelText = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj7 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj2.channelName = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.channelNameText = { flexShrink: 1 };
obj2.topic = { lineHeight: 20, marginTop: 8 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsChannelPreview.tsx");

export default function ChannelPreview(stageInstance) {
  stageInstance = stageInstance.stageInstance;
  const channel = stageInstance.channel;
  const tmp = closure_7();
  const tmp4 = channel(5858)(channel);
  items = [GuildStore];
  const stateFromStores = stageInstance(504).useStateFromStores(items, () => {
    if (null != channel) {
      let guild_id = channel.guild_id;
    } else {
      guild_id = stageInstance.guild_id;
    }
    return GuildStore.getGuild(guild_id);
  });
  if (null == stateFromStores) {
    return null;
  } else {
    const hexWithOpacityResult = tmp5(5241).hexWithOpacity(tmp.borderColor.color, 0.08);
    if (null != channel) {
      const obj2 = { style: null, children: null };
      const items1 = [,];
      ({ container: arr2[0], channelContainer: arr2[1] } = tmp);
      obj2.style = items1;
      const obj3 = { accessibilityRole: "header", variant: "body-sm/medium", color: "text-default", children: null };
      const intl = tmp5(1113).intl;
      obj3.children = intl.string(tmp5(1113).t["EkdZ+M"]);
      const items2 = [closure_5(tmp5(5762).Text, obj3)];
      const obj4 = { style: null, children: null };
      const items3 = [, ,];
      ({ itemContainer: arr4[0], channelItem: arr4[1] } = tmp);
      const obj5 = { borderColor: hexWithOpacityResult };
      items3[2] = obj5;
      obj4.style = items3;
      const obj6 = { guild: stateFromStores, size: tmp5(6708).GuildIconSizes.NORMAL, selected: false };
      const items4 = [closure_5(tmp2(6708), obj6)];
      const obj7 = { style: tmp.channelText, children: null };
      const obj8 = { style: tmp.channelName, children: null };
      const obj9 = { size: "sm", color: tmp2(575).colors.ICON_DEFAULT };
      const items5 = [closure_5(tmp5(6826).VoiceNormalIcon, obj9)];
      const obj10 = {
        style: tmp.channelNameText,
        variant: "body-md/semibold",
        color: "mobile-text-heading-primary",
        lineClamp: 1,
        children: tmp4,
      };
      items5[1] = closure_5(tmp5(5762).Text, obj10);
      obj8.children = items5;
      const items6 = [closure_6(View, obj8)];
      const obj11 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, children: stateFromStores.name };
      items6[1] = closure_5(tmp5(5762).Text, obj11);
      obj7.children = items6;
      items4[1] = closure_6(View, obj7);
      obj4.children = items4;
      items2[1] = closure_6(View, obj4);
      obj2.children = items2;
      let obj12 = obj2;
      const tmp2Result = tmp2(6708);
    } else {
      obj12 = { style: tmp.container, children: null };
      const obj13 = { style: tmp.title, accessibilityRole: "header", variant: "body-xs/semibold", children: null };
      const intl2 = tmp5(1113).intl;
      obj13.children = intl2.string(tmp5(1113).t.InbJ8x);
      const items7 = [closure_5(tmp5(5762).Text, obj13)];
      const obj14 = { style: null, children: null };
      const items8 = [tmp.itemContainer];
      const obj15 = { borderColor: hexWithOpacityResult };
      items8[1] = obj15;
      obj14.style = items8;
      const obj16 = { style: tmp.guildInfo, children: null };
      const obj17 = { guild: stateFromStores, size: tmp5(6708).GuildIconSizes.XXSMALL, selected: false };
      const items9 = [closure_5(tmp2(6708), obj17)];
      const obj18 = {
        style: tmp.guildName,
        variant: "body-sm/medium",
        color: "text-default",
        children: stateFromStores.name,
      };
      items9[1] = closure_5(tmp5(5762).Text, obj18);
      obj16.children = items9;
      const items10 = [closure_6(View, obj16)];
      const obj19 = {
        style: tmp.topic,
        variant: "body-md/semibold",
        color: "mobile-text-heading-primary",
        children: stageInstance.topic,
      };
      items10[1] = closure_5(tmp5(5762).Text, obj19);
      obj14.children = items10;
      items7[1] = closure_6(View, obj14);
      obj12.children = items7;
      const tmp2Result2 = tmp2(6708);
    }
    return closure_6(View, obj12);
  }
  const obj = stageInstance(504);
}
