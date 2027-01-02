// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import useDisplayNameStylesDefault from "../../../display_name_styles/hooks/useDisplayNameStyles.tsx";
import openConjureContextualComposerDefault from "../../contextual_composer/native/openConjureContextualComposer.tsx";
import conjureContextualComposerSurface from "../../contextual_composer/conjureContextualComposerSurface.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";

require = fn;
function useStyledCreatorName(creator, guildId, arg2) {
  _require = creator;
  importDefault = guildId;
  let str = arg2;
  if (arg2 === undefined) {
    str = "body-sm/medium";
  }
  const tmp2 = closure_12();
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
  const tmp9 = useDisplayNameStylesDefault({ userId: creator.id, guildId });
  const displayNameStylesFont = require("useDisplayNameStylesFont").useDisplayNameStylesFont({
    displayNameStyles: tmp9,
  });
  const tmp3Result = require("useDisplayNameStylesFont");
  const processColorStringsArray = require("enhanced_role_colors/EnhancedRoleColorUtils").useProcessColorStringsArray(
    colorStrings,
  );
  const tmp3Result4 = require("enhanced_role_colors/EnhancedRoleColorUtils");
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
    nick = tmp3(5599).getName(creator);
    const tmp3Result6 = tmp3(5599);
  }
  const obj4 = { name: nick, styledName: null };
  let tmp16Result = "dot" === stateFromStores;
  if (tmp16Result) {
    tmp16Result = null != colorString;
  }
  if (tmp16Result) {
    const obj5 = { color: colorString, colors: colorStrings, guildId: tmp, size: "small" };
    tmp16Result = closure_8(tmp3(1189).RoleDot, obj5);
  }
  const items3 = [tmp16Result];
  const obj6 = { variant: str, color: "text-strong", lineClamp: 1, style: null, gradientColors: null, children: null };
  const items4 = [tmp2.nameText, ,];
  let tmp18 = "username" === stateFromStores;
  if (tmp18) {
    tmp18 = null != colorString;
  }
  if (tmp18) {
    const obj7 = { color: colorString };
    tmp18 = obj7;
  }
  items4[1] = tmp18;
  let tmp19 = null != displayNameStylesFont;
  if (tmp19) {
    const obj8 = { fontFamily: displayNameStylesFont };
    tmp19 = obj8;
  }
  items4[2] = tmp19;
  obj6.style = items4;
  let tmp20;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp20 = processColorStringsArray;
  }
  const obj9 = { children: null };
  obj6.gradientColors = tmp20;
  obj6.children = nick;
  items3[1] = closure_8(require("Text/Text").Text, obj6);
  obj9.children = items3;
  obj4.styledName = closure_9(noop.Fragment, obj9, "name");
  return obj4;
}
function CreatorAttributionRow(creator) {
  creator = creator.creator;
  ({ guildId, introGuildId } = creator);
  const surface = creator.surface;
  const onClose = creator.onClose;
  let rowWithDivider = creator.showDivider;
  const tmp = closure_12();
  const tmp4 = introGuildId(surface[17])(introGuildId, ConjureAppProfileCreator);
  items = [creator.id, onClose];
  const isConjureMobileEnabled = creator(surface[18]).useIsConjureMobileEnabled(tmp4, ConjureAppProfileCreator);
  const items1 = [introGuildId, surface];
  const callback = onClose.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    showUserProfileActionSheetDefault({ userId: creator.id });
  }, items);
  const callback1 = onClose.useCallback(() => {
    let result = surface;
    if (surface == null) {
      result = conjureContextualComposerSurface.defaultConjureContextualComposerSurface(introGuildId);
    }
    openConjureContextualComposerDefault({ surface: result, guildId: introGuildId });
    const obj2 = { surface: result, guildId: introGuildId };
  }, items1);
  let obj = creator(surface[18]);
  let obj2 = { style: tmp.avatar, children: null };
  ({ name, styledName } = useStyledCreatorName(creator, guildId, "body-xs/medium"));
  const obj3 = { user: creator, guildId, size: creator(surface[12]).AvatarSizes.SIZE_16, accessible: false };
  const obj4 = { children: null };
  obj2.children = closure_8(creator(surface[12]).Avatar, obj3);
  const items2 = [closure_8(closure_5, obj2), styledName];
  obj4.children = items2;
  const tmp10Result = closure_9(closure_10, obj4);
  const intl = tmp5(tmp3[14]).intl;
  const stringResult = intl.string(introGuildId(surface[15]).RfW4Z7);
  const items3 = [tmp.row];
  if (rowWithDivider) {
    rowWithDivider = tmp.rowWithDivider;
  }
  const obj5 = { style: items3, children: null };
  items3[1] = rowWithDivider;
  if (isConjureMobileEnabled) {
    const obj6 = {
      style: tmp.label,
      accessibilityRole: "button",
      accessibilityLabel: stringResult,
      onPress: callback1,
      children: null,
    };
    const obj7 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: stringResult };
    obj6.children = closure_8(tmp5(tmp3[13]).Text, obj7);
    let tmp12Result = closure_8(closure_4, obj6);
  } else {
    const obj8 = {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 1,
      style: tmp.label,
      children: stringResult,
    };
    tmp12Result = closure_8(tmp5(tmp3[13]).Text, obj8);
  }
  const items4 = [tmp12Result];
  if (creator.disableProfilePress) {
    const obj9 = { style: tmp.creator, children: tmp10Result };
    let tmp12Result2 = closure_8(closure_5, obj9);
  } else {
    const obj10 = {
      style: tmp.creator,
      accessibilityRole: "button",
      accessibilityLabel: name,
      onPress: callback,
      children: tmp10Result,
    };
    tmp12Result2 = closure_8(closure_4, obj10);
  }
  items4[1] = tmp12Result2;
  obj5.children = items4;
  return closure_9(closure_5, obj5);
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const ConjureAppProfileCreator = "ConjureAppProfileCreator";
const createStyles = fn(5398);
let obj2 = {
  footer: {
    marginTop: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  row: null,
  rowWithDivider: null,
  label: null,
  creator: null,
  avatar: null,
  nameText: null,
  originalRow: null,
  text: null,
};
let obj3 = {
  marginTop: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.row = {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: nativeDefault.space.PX_6,
  rowGap: 0,
};
let obj4 = {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: nativeDefault.space.PX_6,
  rowGap: 0,
};
obj2.rowWithDivider = { paddingVertical: nativeDefault.space.PX_12 };
obj2.label = { flexShrink: 0 };
let obj5 = { paddingVertical: nativeDefault.space.PX_12 };
obj2.creator = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  maxWidth: "100%",
  flexShrink: 1,
};
obj2.avatar = { flexShrink: 0 };
obj2.nameText = { flexShrink: 1 };
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  maxWidth: "100%",
  flexShrink: 1,
};
obj2.originalRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
obj2.text = { flexShrink: 1 };
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(surface) {
  ({ creator, guildId, introGuildId } = surface);
  if (introGuildId === undefined) {
    introGuildId = guildId;
  }
  surface = surface.surface;
  ({ showDivider, onClose } = surface);
  if (showDivider === undefined) {
    showDivider = true;
  }
  let flag = surface.disableProfilePress;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = surface.showFallback;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const tmp = closure_12();
  let tmp6 = null == creator;
  if (tmp6) {
    tmp6 = flag2;
  }
  surface(11360)(introGuildId, ConjureAppProfileCreator, tmp6);
  introGuildId(9928);
  if (null == creator) {
    if (flag2) {
      const intl = tmp8(1114).intl;
      const stringResult = intl.string(tmp2(4499).BUJbp3);
      let footer;
      if (showDivider) {
        footer = tmp.footer;
      }
      let obj2 = { style: footer, children: null };
      if (tmp10) {
        items = [tmp.row];
        if (showDivider) {
          showDivider = tmp.rowWithDivider;
        }
        const obj3 = {
          style: null,
          accessibilityRole: "button",
          accessibilityLabel: null,
          onPress: null,
          children: null,
        };
        items[1] = showDivider;
        obj3.style = items;
        obj3.accessibilityLabel = stringResult;
        obj3.onPress = function onPress() {
          let result = surface;
          if (surface == null) {
            result = conjureContextualComposerSurface.defaultConjureContextualComposerSurface(introGuildId);
          }
          openConjureContextualComposerDefault({ surface: result, guildId: introGuildId });
          const obj2 = { surface: result, guildId: introGuildId };
        };
        const obj4 = {
          variant: "body-xs/normal",
          color: "text-subtle",
          lineClamp: 1,
          style: tmp.text,
          children: stringResult,
        };
        obj3.children = closure_8(tmp8(5926).Text, obj4);
        let tmp16Result = closure_8(closure_4, obj3);
      } else {
        const items1 = [tmp.row];
        let rowWithDivider = showDivider;
        if (showDivider) {
          rowWithDivider = tmp.rowWithDivider;
        }
        const obj5 = { style: null, children: null };
        items1[1] = rowWithDivider;
        obj5.style = items1;
        const obj6 = {
          variant: "body-xs/normal",
          color: "text-subtle",
          lineClamp: 1,
          style: tmp.text,
          children: stringResult,
        };
        obj5.children = closure_8(tmp8(5926).Text, obj6);
        tmp16Result = closure_8(closure_5, obj5);
      }
      obj2.children = tmp16Result;
      return closure_8(closure_5, obj2);
    } else {
      return null;
    }
  } else {
    let footer1;
    if (showDivider) {
      footer1 = tmp.footer;
    }
    let obj = { style: footer1, children: null };
    const obj7 = { creator, guildId, introGuildId, surface, onClose, disableProfilePress: flag, showDivider };
    obj.children = closure_8(CreatorAttributionRow, obj7);
    return closure_8(closure_5, obj);
  }
  tmp2 = surface;
  const tmp4 = surface(11360);
}
export { useStyledCreatorName };
export function ConjureAppOriginalCreator(originalCreator) {
  originalCreator = originalCreator.originalCreator;
  ({ guildId, onClose: importDefault, disableProfilePress } = originalCreator);
  if (disableProfilePress === undefined) {
    disableProfilePress = false;
  }
  const tmp = closure_12();
  ({ name, styledName } = useStyledCreatorName(originalCreator, guildId));
  const obj = { user: originalCreator, guildId, size: originalCreator(1189).AvatarSizes.XXSMALL, accessible: false };
  const obj2 = { children: null };
  items = [closure_8(originalCreator(1189).Avatar, obj)];
  const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
  const intl = tmp6(1114).intl;
  obj3.children = intl.format(_modDef4499.Lx1r08, { name: styledName });
  items[1] = closure_8(originalCreator(5926).Text, obj3);
  obj2.children = items;
  const tmp3Result = closure_9(closure_10, obj2);
  if (disableProfilePress) {
    const obj4 = { style: tmp.originalRow, children: tmp3Result };
    let tmp5Result = closure_8(closure_5, obj4);
  } else {
    const obj5 = {
      style: tmp.originalRow,
      accessibilityRole: "button",
      accessibilityLabel: null,
      onPress: null,
      children: null,
    };
    const intl2 = tmp6(1114).intl;
    const obj6 = { name };
    obj5.accessibilityLabel = intl2.formatToPlainString(_modDef4499.Lx1r08, obj6);
    obj5.onPress = function onPress() {
      closure_1_1();
      showUserProfileActionSheetDefault({ userId: originalCreator.id });
    };
    obj5.children = tmp3Result;
    tmp5Result = closure_8(closure_4, obj5);
  }
  return tmp5Result;
}
