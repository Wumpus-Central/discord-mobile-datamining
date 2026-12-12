// discord_app/modules/guild_onboarding_home/native/GuildOnboardingNewMemberActions.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import FlagUtils from "../../../../discord_common/js/shared/utils/FlagUtils.tsx";
import GuildOnboardingHomeActionCreators from "../GuildOnboardingHomeActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import EmojiStore from "../../emojis/EmojiStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import GuildOnboardingHomeSettingsStore from "../GuildOnboardingHomeSettingsStore.tsx";
import GuildOnboardingMemberActionStore from "../GuildOnboardingMemberActionStore.tsx";

require = fn;
function MemberActionRow(icon) {
  const channelId = icon.channelId;
  ({ title, emoji, completed } = icon);
  let id;
  let stateFromStores;
  const tmp = closure_17();
  const checkboxA11yNative = channelId(stateFromStores[15]).useCheckboxA11yNative({ checked: completed });
  ({ accessibilityRole, accessibilityState } = checkboxA11yNative);
  if (emoji == null) {
    emoji = {};
  }
  id = emoji.id;
  const name = emoji.name;
  let obj = channelId(stateFromStores[15]);
  items = [ChannelStore];
  stateFromStores = channelId(stateFromStores[16]).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp7 = id(stateFromStores[17])(stateFromStores, true);
  const tmp2Result = channelId(stateFromStores[16]);
  const items1 = [PermissionStore];
  const stateFromStores1 = channelId(stateFromStores[16]).useStateFromStores(items1, () =>
    PermissionStore.can(Permissions.VIEW_CHANNEL, stateFromStores),
  );
  const tmp2Result3 = channelId(stateFromStores[16]);
  const items2 = [EmojiStore];
  const items3 = [id];
  const stateFromStores2 = channelId(stateFromStores[16]).useStateFromStores(
    items2,
    () => {
      let customEmojiById = null;
      if (null != id) {
        customEmojiById = EmojiStore.getCustomEmojiById(tmp);
      }
      return customEmojiById;
    },
    items3,
  );
  const tmp2Result4 = channelId(stateFromStores[16]);
  const newMemberActionIconURL = id(stateFromStores[18]).getNewMemberActionIconURL({ channelId, icon: icon.icon });
  [][0] = stateFromStores;
  if (null != stateFromStores) {
    if (stateFromStores1) {
      const intl = tmp2(tmp3[20]).intl;
      const obj2 = { channelName: tmp7 };
      const formatToPlainStringResult = intl.formatToPlainString(tmp2(tmp3[20]).t.MkzlDL, obj2);
      const _HermesInternal = HermesInternal;
      const combined = "" + title + ", " + formatToPlainStringResult;
      if (null != newMemberActionIconURL) {
        const obj3 = { style: tmp.icon, source: null, resizeMode: "contain" };
        const obj4 = { uri: newMemberActionIconURL };
        obj3.source = obj4;
        let tmp17 = closure_15(tmp6(tmp3[21]), obj3);
        const intl4 = tmp2(tmp3[20]).intl;
        const obj6 = { name: title };
        const _HermesInternal2 = HermesInternal;
        let combined1 = "" + intl4.formatToPlainString(tmp2(tmp3[20]).t.j0PnmZ, obj6) + ", " + combined;
        let tmp19 = closure_15;
      } else if (null != stateFromStores2) {
        const intl3 = tmp2(tmp3[20]).intl;
        const obj7 = { emojiName: stateFromStores2.name, title, description: formatToPlainStringResult };
        combined1 = intl3.formatToPlainString(tmp2(tmp3[20]).t.nSzqkg, obj7);
        const obj8 = { style: tmp.emoji, source: null, resizeMode: "contain" };
        const obj9 = { uri: null };
        const tmp6Result = tmp6(tmp3[21]);
        const obj10 = { id: null, animated: null, size: null };
        ({ id: obj17.id, animated: obj17.animated } = stateFromStores2);
        obj10.size = EMOJI_URL_BASE_SIZE;
        obj9.uri = tmp6(tmp3[18]).getEmojiURL(obj10);
        obj8.source = obj9;
        tmp17 = closure_15(tmp6Result, obj8);
        tmp19 = closure_15;
        const tmp6Result4 = tmp6(tmp3[18]);
      } else {
        if (null != name) {
          const tmp6Result5 = tmp6(tmp3[22]);
          if (null != tmp6Result5.getByName(tmp6Result6.convertSurrogateToName(name, false))) {
            const intl2 = tmp2(tmp3[20]).intl;
            const obj11 = { emojiName: name, title, description: formatToPlainStringResult };
            combined1 = intl2.formatToPlainString(tmp2(tmp3[20]).t.nSzqkg, obj11);
            const obj12 = { style: tmp.textEmoji, variant: "heading-xxl/medium", children: name };
            tmp17 = closure_15(tmp2(tmp3[23]).Text, obj12);
            tmp19 = closure_15;
          }
          tmp6Result6 = tmp6(tmp3[22]);
        }
        const obj13 = { style: tmp.emojiPlaceholder, children: null };
        const obj14 = { size: tmp2(tmp3[24]).Icon.Sizes.REFRESH_SMALL_16, source: tmp6(tmp3[25]) };
        obj13.children = closure_15(tmp2(tmp3[24]).Icon, obj14);
        tmp17 = closure_15(View, obj13);
        combined1 = combined;
        tmp19 = closure_15;
      }
      const obj15 = {
        accessible: true,
        accessibilityRole,
        accessibilityState,
        accessibilityLabel: combined1,
        onPress: tmp11,
        style: tmp.actionContainer,
        children: null,
      };
      const items4 = [tmp17, ,];
      const obj16 = { style: tmp.channelNameContainer, children: null };
      const obj18 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: title };
      const items5 = [tmp19(tmp2(tmp3[23]).Text, obj18)];
      const obj19 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl5 = tmp2(tmp3[20]).intl;
      const obj20 = { channelName: tmp7 };
      obj19.children = intl5.format(tmp2(tmp3[20]).t.MkzlDL, obj20);
      items5[1] = tmp19(tmp2(tmp3[23]).Text, obj19);
      obj16.children = items5;
      items4[1] = closure_16(View, obj16);
      const obj21 = {
        disableColor: true,
        size: tmp2(tmp3[24]).Icon.Sizes.MEDIUM,
        source: tmp6(completed ? tmp3[27] : tmp3[28]),
      };
      items4[2] = tmp19(tmp2(tmp3[24]).Icon, obj21);
      obj15.children = items4;
      return closure_16(tmp2(tmp3[26]).PressableOpacity, obj15);
    }
  }
  return null;
}
const View = fn(17).View;
const Permissions = fn(1071).Permissions;
const EMOJI_URL_BASE_SIZE = fn(1392).EMOJI_URL_BASE_SIZE;
const GuildMemberFlags = fn(5162).GuildMemberFlags;
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  actionsContainer: { paddingHorizontal: 12 },
  actionsHeader: { display: "flex", marginBottom: 16 },
  actionContainer: {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    marginBottom: 8,
    padding: 12,
    borderRadius: nativeDefault.radii.sm,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  channelNameContainer: { flex: 1, marginHorizontal: 8 },
  icon: null,
  emoji: null,
  textEmoji: null,
  emojiPlaceholder: null,
};
let size = { width: 40, height: 40, borderRadius: nativeDefault.radii.xs };
obj2.icon = size;
obj2.emoji = { width: 40, height: 40 };
obj2.textEmoji = { width: 40, textAlign: "center" };
const size1 = {
  width: 40,
  height: 40,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: 20,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
obj2.emojiPlaceholder = size1;
let closure_17 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/GuildOnboardingNewMemberActions.tsx");

export default function GuildOnboardingNewMemberActions(guildId) {
  guildId = guildId.guildId;
  let stateFromStores2;
  const tmp = closure_17();
  items = [GuildOnboardingHomeSettingsStore];
  const items1 = [guildId];
  const stateFromStores = guildId(stateFromStores2[16]).useStateFromStores(
    items,
    () => GuildOnboardingHomeSettingsStore.getNewMemberActions(guildId),
    items1,
  );
  let obj = guildId(stateFromStores2[16]);
  const items2 = [GuildOnboardingMemberActionStore];
  const stateFromStores1 = guildId(stateFromStores2[16]).useStateFromStores(items2, () =>
    GuildOnboardingMemberActionStore.getCompletedActions(guildId),
  );
  let obj2 = guildId(stateFromStores2[16]);
  const items3 = [GuildMemberStore];
  stateFromStores2 = guildId(stateFromStores2[16]).useStateFromStores(items3, () =>
    GuildMemberStore.getSelfMember(guildId),
  );
  const obj3 = guildId(stateFromStores2[16]);
  const items4 = [GuildStore];
  const stateFromStores3 = guildId(stateFromStores2[16]).useStateFromStores(items4, () => GuildStore.getGuild(guildId));
  const items5 = [stateFromStores1, guildId];
  let flags;
  if (stateFromStores2 != null) {
    flags = stateFromStores2.flags;
  }
  items5[2] = flags;
  const effect = stateFromStores3.useEffect(() => {
    let hasFlagResult = null == stateFromStores1;
    if (hasFlagResult) {
      let flags;
      if (stateFromStores2 != null) {
        flags = stateFromStores2.flags;
      }
      hasFlagResult = null != flags;
    }
    if (hasFlagResult) {
      let num = stateFromStores2.flags;
      if (num == null) {
        num = 0;
      }
      hasFlagResult = FlagUtils.hasFlag(num, GuildMemberFlags.STARTED_HOME_ACTIONS);
    }
    if (hasFlagResult) {
      const newMemberActions = GuildOnboardingHomeActionCreators.fetchNewMemberActions(guildId);
    }
  }, items5);
  [][0] = stateFromStores3;
  let tmp15Result2 = null;
  if (null != stateFromStores2) {
    tmp15Result2 = null;
    if (null != stateFromStores) {
      tmp15Result2 = null;
      if (0 !== stateFromStores.length) {
        const obj5 = { style: tmp.actionsContainer, children: null };
        const obj6 = { style: tmp.actionsHeader, children: null };
        const obj7 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: null };
        const intl3 = tmp2(tmp3[20]).intl;
        obj7.children = intl3.string(tmp2(tmp3[20]).t.LhlgY9);
        obj6.children = closure_15(tmp2(tmp3[23]).Heading, obj7);
        const items6 = [
          closure_15(View, obj6),
          stateFromStores.map((channelId) => {
            const obj = {
              channelId: channelId.channelId,
              title: channelId.title,
              emoji: channelId.emoji,
              icon: channelId.icon,
              completed: null,
            };
            let flag;
            if (stateFromStores1 != null) {
              flag = tmp3[channelId.channelId];
            }
            if (flag == null) {
              flag = false;
            }
            obj.completed = flag;
            return colors(MemberActionRow, obj, "member-action-" + channelId.channelId);
          }),
        ];
        let rulesChannelId;
        if (stateFromStores3 != null) {
          rulesChannelId = stateFromStores3.rulesChannelId;
        }
        let tmp15Result = null != rulesChannelId;
        if (tmp15Result) {
          const obj8 = {
            accessible: true,
            accessibilityRole: "button",
            accessibilityLabel: null,
            onPress: null,
            style: null,
            children: null,
          };
          const intl = tmp2(tmp3[20]).intl;
          obj8.accessibilityLabel = intl.string(tmp2(tmp3[20]).t["K/i3iQ"]);
          obj8.onPress = tmp10;
          obj8.style = tmp.actionContainer;
          const obj9 = { style: tmp.emojiPlaceholder, children: null };
          const obj10 = { size: tmp2(tmp3[24]).Icon.Sizes.REFRESH_SMALL_16, source: stateFromStores1(tmp3[30]) };
          obj9.children = closure_15(tmp2(tmp3[24]).Icon, obj10);
          const items7 = [closure_15(View, obj9)];
          const obj11 = { style: tmp.channelNameContainer, children: null };
          const obj12 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: null };
          const intl2 = tmp2(tmp3[20]).intl;
          obj12.children = intl2.string(tmp2(tmp3[20]).t["K/i3iQ"]);
          obj11.children = closure_15(tmp2(tmp3[23]).Text, obj12);
          items7[1] = closure_15(View, obj11);
          obj8.children = items7;
          tmp15Result = closure_16(tmp2(tmp3[26]).PressableOpacity, obj8);
        }
        items6[2] = tmp15Result;
        obj5.children = items6;
        tmp15Result2 = closure_16(View, obj5);
      }
    }
  }
  return tmp15Result2;
}
