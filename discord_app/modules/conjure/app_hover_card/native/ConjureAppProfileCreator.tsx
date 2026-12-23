// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";

const require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  footer: {
    marginTop: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  creator: null,
  text: null,
};
let obj3 = {
  marginTop: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.creator = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_12,
};
obj2.text = { flexShrink: 1 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  creator = creator.creator;
  const guildId = creator.guildId;
  ({ onClose: dependencyMap, showDivider } = creator);
  if (showDivider === undefined) {
    showDivider = true;
  }
  items = [AccessibilityStore];
  const stateFromStores = creator(504).useStateFromStores(items, () => roleStyle.roleStyle);
  const obj = creator(504);
  const items1 = [GuildMemberStore];
  const items2 = [guildId, creator.id];
  const stateFromStores1 = creator(504).useStateFromStores(
    items1,
    () => {
      let member = null;
      if (null != guildId) {
        member = GuildMemberStore.getMember(tmp, creator.id);
      }
      return member;
    },
    items2,
  );
  let colorString;
  if (stateFromStores1 != null) {
    colorString = stateFromStores1.colorString;
  }
  if (colorString == null) {
    colorString = null;
  }
  let colorStrings;
  if (stateFromStores1 != null) {
    colorStrings = stateFromStores1.colorStrings;
  }
  if (colorStrings == null) {
    colorStrings = null;
  }
  const obj2 = creator(504);
  const obj3 = { userId: creator.id, guildId };
  const tmp8 = guildId(6710)({ userId: creator.id, guildId });
  const displayNameStylesFont = creator(9562).useDisplayNameStylesFont({ displayNameStyles: tmp8 });
  const tmpResult = creator(9562);
  const processColorStringsArray = creator(8643).useProcessColorStringsArray(colorStrings);
  const tmpResult4 = creator(8643);
  const isRoleStyleAndRoleColorsEligibleForERC = creator(8643).useIsRoleStyleAndRoleColorsEligibleForERC(
    guildId,
    creator.id,
    stateFromStores,
    processColorStringsArray,
  );
  const tmp12 = closure_10();
  let nick;
  if (stateFromStores1 != null) {
    nick = stateFromStores1.nick;
  }
  if (nick == null) {
    nick = tmp(5596).getName(creator);
    const tmpResult6 = tmp(5596);
  }
  let footer;
  if (showDivider) {
    footer = tmp12.footer;
  }
  const obj4 = { style: footer, children: null };
  const obj5 = {
    style: tmp12.creator,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const intl = tmp(1114).intl;
  obj5.accessibilityLabel = intl.formatToPlainString(guildId(4497).ThorDA, { name: nick });
  obj5.onPress = function onPress() {
    dependencyMap();
    showUserProfileActionSheetDefault({ userId: creator.id });
  };
  const obj6 = { user: creator, guildId, size: creator(1189).AvatarSizes.XSMALL, accessible: false };
  const items3 = [closure_8(creator(1189).Avatar, obj6)];
  const obj7 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp12.text, children: null };
  const intl2 = tmp(1114).intl;
  let tmp14Result = "dot" === stateFromStores;
  if (tmp14Result) {
    tmp14Result = null != colorString;
  }
  if (tmp14Result) {
    const obj8 = { color: colorString, colors: colorStrings, guildId, size: "small" };
    tmp14Result = closure_8(tmp(1189).RoleDot, obj8);
  }
  const items4 = [tmp14Result];
  let tmp21 = "username" === stateFromStores;
  if (tmp21) {
    tmp21 = null != colorString;
  }
  if (tmp21) {
    const obj9 = { color: colorString };
    tmp21 = obj9;
  }
  const items5 = [tmp21];
  let tmp22 = null != displayNameStylesFont;
  if (tmp22) {
    const obj10 = { fontFamily: displayNameStylesFont };
    tmp22 = obj10;
  }
  const obj11 = {
    variant: "body-sm/normal",
    color: "text-strong",
    style: items5,
    gradientColors: null,
    children: null,
  };
  items5[1] = tmp22;
  let tmp23;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp23 = processColorStringsArray;
  }
  const obj12 = { name: null };
  const obj13 = { children: null };
  obj11.gradientColors = tmp23;
  obj11.children = nick;
  items4[1] = closure_8(creator(5923).Text, obj11);
  obj13.children = items4;
  obj12.name = closure_9(noop.Fragment, obj13, "name");
  obj7.children = intl2.format(guildId(4497).ThorDA, obj12);
  items3[1] = closure_8(creator(5923).Text, obj7);
  obj5.children = items3;
  obj4.children = closure_9(closure_4, obj5);
  return closure_8(closure_5, obj4);
}
