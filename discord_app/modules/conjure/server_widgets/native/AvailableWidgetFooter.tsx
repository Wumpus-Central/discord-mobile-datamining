// discord_app/modules/conjure/server_widgets/native/AvailableWidgetFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import transitionToGuild from "../../../routing/transitionToGuild.native.tsx";
import PlusSmallIcon from "../../../../design/components/Icon/native/redesign/generated/PlusSmallIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildChannelStore from "../../../../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";

require = fn;
function CreatorLine(creator) {
  creator = creator.creator;
  const guildId = creator.guildId;
  const member = creator.member;
  dependencyMap = undefined;
  let processColorStringsArray;
  let roleStyle;
  items = [roleStyle];
  const stateFromStores = creator(504).useStateFromStores(items, () => roleStyle.roleStyle);
  let tmp5 = null;
  if ("username" === stateFromStores) {
    let colorString;
    if (member != null) {
      colorString = member.colorString;
    }
    if (colorString == null) {
      colorString = null;
    }
    tmp5 = colorString;
  }
  dependencyMap = closure_10(tmp5);
  let obj = creator(504);
  let colorStrings;
  if (member != null) {
    colorStrings = member.colorStrings;
  }
  processColorStringsArray = creator(8645).useProcessColorStringsArray(colorStrings);
  const tmpResult = creator(8645);
  roleStyle = creator(8645).useIsRoleStyleAndRoleColorsEligibleForERC(
    guildId,
    creator.id,
    stateFromStores,
    processColorStringsArray,
  );
  const obj2 = {
    variant: "body-sm/normal",
    color: "text-subtle",
    lineClamp: 1,
    accessible: true,
    accessibilityRole: "link",
    onPress: function openCreator() {
      const obj = { userId: creator.id, channelId: null };
      const defaultChannel = GuildChannelStore.getDefaultChannel(guildId);
      let id;
      if (defaultChannel != null) {
        id = defaultChannel.id;
      }
      obj.channelId = id;
      showUserProfileActionSheetDefault(obj);
    },
    children: null,
  };
  const intl = tmp(1114).intl;
  let nick;
  if (member != null) {
    nick = member.nick;
  }
  if (nick == null) {
    nick = tmp(5598).getName(creator);
    const tmpResult4 = tmp(5598);
  }
  obj2.children = intl.format(guildId(4499)["9Gdk53"], {
    name: nick,
    creatorHook(children, id) {
      const obj = { variant: "body-sm/medium", style: name.name, gradientColors: null, children: null };
      let tmp2;
      if (closure_4) {
        tmp2 = processColorStringsArray;
      }
      obj.gradientColors = tmp2;
      obj.children = children;
      return metroImportDefault(Text_Text.Text, obj, id);
    },
  });
  return closure_7(creator(5925).Text, obj2);
}
const View = fn(17).View;
const CARD_PADDING = fn(7886).CARD_PADDING;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let createStyles = fn(5398);
let obj2 = {
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    marginHorizontal: -CARD_PADDING,
    marginBottom: -CARD_PADDING,
    marginTop: CARD_PADDING,
    paddingHorizontal: CARD_PADDING,
    paddingVertical: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  server: null,
  copy: null,
  attribution: null,
  avatar: null,
  lines: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  marginHorizontal: -CARD_PADDING,
  marginBottom: -CARD_PADDING,
  marginTop: CARD_PADDING,
  paddingHorizontal: CARD_PADDING,
  paddingVertical: nativeDefault.space.PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderTopWidth: 1,
  borderStyle: "dashed",
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.server = { minHeight: nativeDefault.space.PX_48 };
let obj4 = { minHeight: nativeDefault.space.PX_48 };
obj2.copy = { minHeight: nativeDefault.space.PX_48 };
let obj5 = { minHeight: nativeDefault.space.PX_48 };
obj2.attribution = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  borderRadius: nativeDefault.radii.round,
  flexShrink: 0,
};
obj2.avatar = size;
obj2.lines = { flex: 1 };
let closure_9 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_10 = createStyles.createStyles((arg0) => {
  let TEXT_SUBTLE = arg0;
  if (arg0 == null) {
    TEXT_SUBTLE = nativeDefault.colors.TEXT_SUBTLE;
  }
  return { name: { color: TEXT_SUBTLE } };
});
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/AvailableWidgetFooter.tsx");

export default function AvailableWidgetFooter(arg0) {
  ({ variant, children, onAdd, adding, disabled } = arg0);
  const tmp = closure_9();
  const obj = { style: null, children: null };
  items = [tmp.footer, tmp[variant]];
  obj.style = items;
  const items1 = [metroImportDefault(View, { style: tmp.lines, children })];
  const obj3 = {
    variant: "primary",
    size: "sm",
    icon: metroImportDefault(PlusSmallIcon.PlusSmallIcon, { size: "xs" }),
    text: null,
    loading: null,
    disabled: null,
    onPress: null,
  };
  const intl = util.intl;
  obj3.text = intl.string(_modDef4499.j6ztO0);
  obj3.loading = adding;
  obj3.disabled = disabled;
  obj3.onPress = onAdd;
  items1[1] = metroImportDefault(components_Button_Button.Button, obj3);
  obj.children = items1;
  return React5(View, obj);
}
export function ServerWidgetAttribution(guild) {
  guild = guild.guild;
  const creator = guild.creator;
  const tmp = closure_9();
  let id;
  if (creator != null) {
    id = creator.id;
  }
  items = [GuildMemberStore];
  const items1 = [guild.id, id];
  const stateFromStores = guild(504).useStateFromStores(
    items,
    () => {
      let member = null;
      if (null != id) {
        member = GuildMemberStore.getMember(guild.id, tmp);
      }
      return member;
    },
    items1,
  );
  const obj2 = { style: tmp.attribution, children: null };
  if (null == creator) {
    const items2 = [tmp8];
    const obj3 = { style: tmp.lines, children: null };
    let tmp15 = null != creator;
    if (tmp15) {
      const obj4 = { creator, guildId: guild.id, member: stateFromStores };
      tmp15 = closure_7(CreatorLine, obj4);
    }
    const items3 = [tmp15];
    const obj5 = {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 1,
      accessible: true,
      accessibilityRole: "link",
      onPress: function openServer() {
        transitionToGuild.transitionToGuild(guild.id);
        ActionSheetActionCreatorsDefault.hideAllActionSheets();
      },
      children: null,
    };
    const intl = tmp3(1114).intl;
    const obj6 = {
      guildName: guild.name,
      serverHook(arg0) {
        return arg0;
      },
    };
    obj5.children = intl.formatToPlainString(id(4499).CbSGXO, obj6);
    items3[1] = closure_7(tmp3(5925).Text, obj5);
    obj3.children = items3;
    items2[1] = closure_8(View, obj3);
    obj2.children = items2;
    return closure_8(View, obj2);
  } else {
    let avatar;
    if (stateFromStores != null) {
      avatar = stateFromStores.avatar;
    }
    if (null != avatar) {
      let guildMemberAvatarSource = tmp3(1419).getGuildMemberAvatarSource(stateFromStores, creator);
      const tmp3Result = tmp3(1419);
    } else {
      guildMemberAvatarSource = creator.getAvatarSource(guild.id, false, 64);
    }
    const obj7 = {
      source: guildMemberAvatarSource,
      style: tmp.avatar,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
    };
    closure_7(id(6121), obj7);
    const tmp11 = id(6121);
  }
  let obj = guild(504);
}
