// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import useDisplayNameStylesDefault from "../../../display_name_styles/hooks/useDisplayNameStyles.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";

const require = fn;
function useStyledCreatorName(creator, guildId) {
  _require = creator;
  importDefault = guildId;
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => roleStyle.roleStyle);
  const obj = require("initialize");
  const items1 = [GuildMemberStore];
  const items2 = [guildId, creator.id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      let member = null;
      if (null != closure_1) {
        member = GuildMemberStore.getMember(tmp, id.id);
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
  const obj2 = require("initialize");
  const obj3 = { userId: creator.id, guildId };
  const tmp8 = useDisplayNameStylesDefault({ userId: creator.id, guildId });
  const displayNameStylesFont = require("useDisplayNameStylesFont").useDisplayNameStylesFont({
    displayNameStyles: tmp8,
  });
  const tmp2Result = require("useDisplayNameStylesFont");
  const processColorStringsArray = require("enhanced_role_colors/EnhancedRoleColorUtils").useProcessColorStringsArray(
    colorStrings,
  );
  const tmp2Result4 = require("enhanced_role_colors/EnhancedRoleColorUtils");
  let nick;
  const isRoleStyleAndRoleColorsEligibleForERC =
    require("enhanced_role_colors/EnhancedRoleColorUtils").useIsRoleStyleAndRoleColorsEligibleForERC(
      tmp,
      creator.id,
      stateFromStores,
      processColorStringsArray,
    );
  if (stateFromStores1 != null) {
    nick = stateFromStores1.nick;
  }
  if (nick == null) {
    nick = tmp2(5599).getName(creator);
    const tmp2Result6 = tmp2(5599);
  }
  const obj4 = { name: nick, styledName: null };
  let tmp15Result = "dot" === stateFromStores;
  if (tmp15Result) {
    tmp15Result = null != colorString;
  }
  if (tmp15Result) {
    const obj5 = { color: colorString, colors: colorStrings, guildId: tmp, size: "small" };
    tmp15Result = closure_8(tmp2(1189).RoleDot, obj5);
  }
  const items3 = [tmp15Result];
  let tmp17 = "username" === stateFromStores;
  if (tmp17) {
    tmp17 = null != colorString;
  }
  if (tmp17) {
    const obj6 = { color: colorString };
    tmp17 = obj6;
  }
  const items4 = [tmp17];
  let tmp18 = null != displayNameStylesFont;
  if (tmp18) {
    const obj7 = { fontFamily: displayNameStylesFont };
    tmp18 = obj7;
  }
  const obj8 = { variant: "body-sm/normal", color: "text-strong", style: items4, gradientColors: null, children: null };
  items4[1] = tmp18;
  let tmp19;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp19 = processColorStringsArray;
  }
  const obj9 = { children: null };
  obj8.gradientColors = tmp19;
  obj8.children = nick;
  items3[1] = closure_8(require("Text/Text").Text, obj8);
  obj9.children = items3;
  obj4.styledName = closure_9(noop.Fragment, obj9, "name");
  return obj4;
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  footer: {
    marginTop: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  creator: null,
  originalRow: null,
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
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_12,
};
obj2.originalRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
obj2.text = { flexShrink: 1 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  creator = creator.creator;
  let flag = creator.isCopy;
  if (flag === undefined) {
    flag = false;
  }
  ({ guildId, onClose: importDefault, showDivider } = creator);
  if (showDivider === undefined) {
    showDivider = true;
  }
  const tmp = closure_10();
  ({ name, styledName } = useStyledCreatorName(creator, guildId));
  const tmp4 = _modDef4499;
  if (flag) {
    let ThorDA = tmp4.O3UUmm;
  } else {
    ThorDA = tmp4.ThorDA;
  }
  let footer;
  if (showDivider) {
    footer = tmp.footer;
  }
  const obj = { style: footer, children: null };
  const obj2 = {
    style: tmp.creator,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const intl = creator(1114).intl;
  obj2.accessibilityLabel = intl.formatToPlainString(ThorDA, { name });
  obj2.onPress = function onPress() {
    closure_1_1();
    showUserProfileActionSheetDefault({ userId: creator.id });
  };
  const obj3 = { user: creator, guildId, size: creator(1189).AvatarSizes.XSMALL, accessible: false };
  items = [closure_8(creator(1189).Avatar, obj3)];
  const obj4 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
  const intl2 = tmp11(1114).intl;
  obj4.children = intl2.format(ThorDA, { name: styledName });
  items[1] = closure_8(creator(5926).Text, obj4);
  obj2.children = items;
  obj.children = closure_9(closure_4, obj2);
  return closure_8(closure_5, obj);
}
export function ConjureAppOriginalCreator(originalCreator) {
  originalCreator = originalCreator.originalCreator;
  ({ guildId, onClose: importDefault } = originalCreator);
  const tmp = closure_10();
  const obj = {
    style: tmp.originalRow,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  ({ name, styledName } = useStyledCreatorName(originalCreator, guildId));
  const intl = originalCreator(1114).intl;
  obj.accessibilityLabel = intl.formatToPlainString(_modDef4499.Lx1r08, { name });
  obj.onPress = function onPress() {
    closure_1_1();
    showUserProfileActionSheetDefault({ userId: originalCreator.id });
  };
  const obj2 = { user: originalCreator, guildId, size: originalCreator(1189).AvatarSizes.XXSMALL, accessible: false };
  items = [closure_8(originalCreator(1189).Avatar, obj2)];
  const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
  const intl2 = tmp5(1114).intl;
  obj3.children = intl2.format(_modDef4499.Lx1r08, { name: styledName });
  items[1] = closure_8(originalCreator(5926).Text, obj3);
  obj.children = items;
  return closure_9(closure_4, obj);
}
