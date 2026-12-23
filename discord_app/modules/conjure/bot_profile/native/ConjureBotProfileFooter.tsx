// discord_app/modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import openConjureProjectInBuilderDefault from "../../projects/openConjureProjectInBuilder.native.tsx";
import openConjureSharedProjectRemixSheetDefault from "../../share/native/openConjureSharedProjectRemixSheet.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function closeProfile() {
  ActionSheetActionCreatorsDefault.hideActionSheet();
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5398);
let closure_7 = createStyles.createStyles((arg0, backgroundColor, fontScale) => {
  const obj = {
    footer: {
      backgroundColor,
      borderTopColor: "transparent",
      borderTopWidth: 1,
      paddingHorizontal: nativeDefault.space.PX_16,
      paddingTop: nativeDefault.space.PX_16,
      paddingBottom: arg0 + nativeDefault.space.PX_4,
    },
    inline: null,
    creator: null,
    inlineCreator: null,
  };
  const obj2 = {
    backgroundColor,
    borderTopColor: "transparent",
    borderTopWidth: 1,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: arg0 + nativeDefault.space.PX_4,
  };
  obj.inline = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const obj4 = { minHeight: null };
  const obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const bound = Math.max(
    nativeDefault.space.PX_24,
    useScaledTextLineHeight.scaleTextLineHeight("body-sm/normal", fontScale),
  );
  obj4.minHeight = bound + 2 * nativeDefault.space.PX_12;
  obj.creator = obj4;
  obj.inlineCreator = { flex: 1 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx");

export default function ConjureBotProfileFooter(guildId) {
  guildId = guildId.guildId;
  editProject = undefined;
  let remixProject;
  const themeContext = guildId(remixProject[9]).useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  const obj = guildId(remixProject[9]);
  const gradientFallbackBackground = guildId(remixProject[10]).useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  }).gradientFallbackBackground;
  guildId(remixProject[11]);
  let tmp7 = gradientFallbackBackground;
  if (null != primaryColor) {
    tmp7 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp7 = tmp6;
    }
  }
  const obj2 = guildId(remixProject[10]);
  const fontScale = guildId(remixProject[12]).useFontScale();
  const tmp9 = closure_7(editProject(remixProject[8])().bottom, tmp7, fontScale);
  const tmp10 = editProject(remixProject[13])(guildId.application, guildId);
  if (null == tmp10) {
    return null;
  } else {
    ({ creator, editProject } = tmp10);
    remixProject = tmp10.remixProject;
    let inlineCreator = fontScale <= 1.2 && (null != editProject) !== (null != remixProject);
    let tmp11 = null;
    if (null != editProject) {
      const obj3 = { variant: "secondary-overlay", grow: !inlineCreator, text: null, onPress: null };
      const intl = tmp3(tmp2[15]).intl;
      obj3.text = intl.string(tmp3(tmp2[15]).t.bt75uw);
      obj3.onPress = function onPress() {
        openConjureProjectInBuilderDefault(editProject);
      };
      tmp11 = closure_5(tmp3(tmp2[14]).Button, obj3);
    }
    let tmp13 = null;
    if (null != remixProject) {
      const obj4 = { variant: "secondary-overlay", grow: !inlineCreator, text: null, onPress: null };
      const intl2 = tmp3(tmp2[15]).intl;
      obj4.text = intl2.string(tmp(tmp2[17]).XWgAfc);
      obj4.onPress = function onPress() {
        ActionSheetActionCreatorsDefault.hideActionSheet();
        openConjureSharedProjectRemixSheetDefault(remixProject, guildId);
      };
      tmp13 = closure_5(tmp3(tmp2[14]).Button, obj4);
    }
    items = [tmp9.footer];
    let inline = inlineCreator;
    if (inlineCreator) {
      inline = tmp9.inline;
    }
    const obj5 = { style: null, children: null };
    items[1] = inline;
    obj5.style = items;
    const obj6 = { backgroundColor: tmp7 };
    const items1 = [closure_5(tmp3(tmp2[19]).ConjureProfileGlow, obj6), ,];
    const items2 = [tmp9.creator];
    if (inlineCreator) {
      inlineCreator = tmp9.inlineCreator;
    }
    const obj7 = { style: null, children: null };
    items2[1] = inlineCreator;
    obj7.style = items2;
    let tmp17Result = null != creator;
    if (tmp17Result) {
      const obj8 = { creator, guildId, onClose: closeProfile, showDivider: false };
      tmp17Result = closure_5(tmp(tmp2[20]), obj8);
    }
    obj7.children = tmp17Result;
    items1[1] = closure_5(View, obj7);
    if (null != tmp11) {
      if (null != tmp13) {
        const obj9 = { children: null };
        const items3 = [tmp11, tmp13];
        obj9.children = items3;
        let tmp15Result = closure_6(tmp3(tmp2[21]).TwinButtons, obj9);
      }
      items1[2] = tmp15Result;
      obj5.children = items1;
      return closure_6(View, obj5);
    }
    tmp15Result = tmp11;
    if (tmp11 == null) {
      tmp15Result = tmp13;
    }
  }
  const tmp3Result = guildId(remixProject[12]);
}
