// discord_app/modules/conjure/server_widgets/native/AvailableWidgetFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import utils_FunctionUtils from "../../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import transitionToGuild from "../../../routing/transitionToGuild.native.tsx";
import PlusSmallIcon from "../../../../design/components/Icon/native/redesign/generated/PlusSmallIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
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
  function openConjure() {
    utils_FunctionUtils.ignoreErrors(
      (async () => {
        if (v3 === 2) {
          v3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            v3 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                v3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                c1 = 1;
                v3 = 1;
                const obj4 = { value: v3(paths[16])(paths[15], paths.paths), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              value.default({ surface: "profile_widget", guildId: null });
              v3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp8) {
            v3 = tmp;
            throw tmp8;
          }
        }
      })(),
    );
  }
  items = [AccessibilityStore];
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
  let obj = creator(504);
  const tmp4Result = closure_12(tmp5);
  let colorStrings;
  if (member != null) {
    colorStrings = member.colorStrings;
  }
  const processColorStringsArray = creator(8646).useProcessColorStringsArray(colorStrings);
  let tmpResult = creator(8646);
  const isRoleStyleAndRoleColorsEligibleForERC = creator(8646).useIsRoleStyleAndRoleColorsEligibleForERC(
    guildId,
    creator.id,
    stateFromStores,
    processColorStringsArray,
  );
  const tmpResult4 = creator(8646);
  const tmp11 = guildId(11360)(null, "AvailableWidgetFooter");
  dependencyMap = creator(9927).useIsConjureMobileEnabled(tmp11, "AvailableWidgetFooter");
  const intl = tmp(1114).intl;
  let obj2 = {
    conjureHook(children, arg1) {
      if (closure_2) {
        const obj2 = {
          variant: "body-sm/normal",
          color: "text-subtle",
          accessibilityRole: "button",
          onPress: openConjure,
          children,
        };
        let tmpResult = React6(Text_Text.Text, obj2, arg1);
      } else {
        const obj = { children };
        tmpResult = React6(noop.Fragment, obj, arg1);
      }
      return tmpResult;
    },
    name: null,
  };
  let obj3 = {
    variant: "body-sm/medium",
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
    style: tmp4Result.name,
    gradientColors: null,
    children: null,
  };
  let tmp13;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp13 = processColorStringsArray;
  }
  obj3.gradientColors = tmp13;
  let nick;
  if (member != null) {
    nick = member.nick;
  }
  if (nick == null) {
    nick = tmp(5599).getName(creator);
    const tmpResult6 = tmp(5599);
  }
  let obj4 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: null };
  obj3.children = nick;
  obj2.name = closure_9(creator(5926).Text, obj3, "name");
  obj4.children = intl.format(guildId(4499).j0iDW9, obj2);
  return closure_9(creator(5926).Text, obj4);
}
const View = fn(17).View;
const CARD_PADDING = fn(7888).CARD_PADDING;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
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
let closure_11 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_12 = createStyles.createStyles((arg0) => {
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
  const tmp = closure_11();
  const obj = { style: null, children: null };
  items = [tmp.footer, tmp[variant]];
  obj.style = items;
  const items1 = [React6(View, { style: tmp.lines, children })];
  const obj3 = {
    variant: "primary",
    size: "sm",
    icon: React6(PlusSmallIcon.PlusSmallIcon, { size: "xs" }),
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
  items1[1] = React6(components_Button_Button.Button, obj3);
  obj.children = items1;
  return refs(View, obj);
}
export function ServerWidgetAttribution(guild) {
  guild = guild.guild;
  const creator = guild.creator;
  const tmp = closure_11();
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
      tmp15 = closure_9(CreatorLine, obj4);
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
    items3[1] = closure_9(tmp3(5926).Text, obj5);
    obj3.children = items3;
    items2[1] = closure_10(View, obj3);
    obj2.children = items2;
    return closure_10(View, obj2);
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
    closure_9(id(6122), obj7);
    const tmp11 = id(6122);
  }
  let obj = guild(504);
}
