// discord_app/modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import openConjureProjectInBuilderDefault from "../../projects/openConjureProjectInBuilder.native.tsx";
import openConjureSharedProjectRemixSheetDefault from "../../share/native/openConjureSharedProjectRemixSheet.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const require = globalThis.__r;

require = fn;
function closeProfile() {
  ActionSheetActionCreatorsDefault.hideActionSheet();
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles((arg0, backgroundColor, fontScale) => {
  const obj = {
    backgroundColor,
    borderTopColor: "transparent",
    borderTopWidth: 1,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: null,
  };
  if (obj2.isIOS()) {
    const _Math = Math;
    let bound = Math.max(arg0, nativeDefault.space.PX_4);
  } else {
    bound = arg0 + nativeDefault.space.PX_4;
  }
  const obj3 = { footer: obj, inline: null, creator: null, inlineCreator: null };
  obj.paddingBottom = bound;
  obj2 = PlatformUtils;
  obj3.inline = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const obj5 = { minHeight: null };
  const obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  const bound1 = Math.max(
    nativeDefault.space.PX_24,
    useScaledTextLineHeight.scaleTextLineHeight("body-sm/normal", fontScale),
  );
  obj5.minHeight = bound1 + 2 * nativeDefault.space.PX_12;
  obj3.creator = obj5;
  obj3.inlineCreator = { flex: 1 };
  return obj3;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx");

export default function ConjureBotProfileFooter(guildId) {
  guildId = guildId.guildId;
  importDefault = undefined;
  editProject = undefined;
  let remixProject;
  importDefault = noop.useContext(require("ActionSheetContext"));
  const themeContext = guildId(editProject[12]).useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  let obj = guildId(editProject[12]);
  const gradientFallbackBackground = guildId(editProject[13]).useUserProfileColors({
    theme,
    primaryColor,
    secondaryColor,
  }).gradientFallbackBackground;
  guildId(editProject[14]);
  let tmp7 = gradientFallbackBackground;
  if (null != primaryColor) {
    tmp7 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp7 = tmp6;
    }
  }
  const obj2 = guildId(editProject[13]);
  const fontScale = guildId(editProject[15]).useFontScale();
  const tmp9 = closure_9(require("useSafeAreaInsets")().bottom, tmp7, fontScale);
  const tmp10 = require("useConjureBotProfileFooter")(guildId.application, guildId);
  if (null == tmp10) {
    return null;
  } else {
    ({ creator, editProject } = tmp10);
    remixProject = tmp10.remixProject;
    let inlineCreator = fontScale <= 1.2 && (null != editProject) !== (null != remixProject);
    let tmp11 = null;
    if (null != editProject) {
      const obj3 = { variant: "secondary-overlay", grow: !inlineCreator, text: null, onPress: null };
      const intl = tmp3(tmp2[18]).intl;
      obj3.text = intl.string(tmp3(tmp2[18]).t.bt75uw);
      obj3.onPress = function onPress() {
        openConjureProjectInBuilderDefault(editProject);
      };
      tmp11 = closure_7(tmp3(tmp2[17]).Button, obj3);
    }
    let tmp13 = null;
    if (null != remixProject) {
      const obj4 = { variant: "secondary-overlay", grow: !inlineCreator, text: null, onPress: null };
      const intl2 = tmp3(tmp2[18]).intl;
      obj4.text = intl2.string(tmp(tmp2[20]).XWgAfc);
      obj4.onPress = function onPress() {
        const stack = ActionSheetStore.getStack();
        const atResult = stack.at(-2);
        guildId = atResult;
        let str = "replaceTopSheet";
        if (1 === stack.length) {
          str = "stack";
        }
        const obj = { stackingBehavior: str, closeParentSheet: null };
        if (null != atResult) {
          let fn = () => closure_1(editProject[9]).hideActionSheet(atResult.key);
        } else if (close != null) {
          fn = close.close;
        }
        obj.closeParentSheet = fn;
        openConjureSharedProjectRemixSheetDefault(remixProject, guildId, null, obj);
      };
      tmp13 = closure_7(tmp3(tmp2[17]).Button, obj4);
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
    const items1 = [closure_7(tmp3(tmp2[22]).ConjureProfileGlow, obj6), ,];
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
      tmp17Result = closure_7(tmp(tmp2[23]), obj8);
    }
    obj7.children = tmp17Result;
    items1[1] = closure_7(View, obj7);
    if (null != tmp11) {
      if (null != tmp13) {
        const obj9 = { children: null };
        const items3 = [tmp11, tmp13];
        obj9.children = items3;
        let tmp15Result = closure_8(tmp3(tmp2[24]).TwinButtons, obj9);
      }
      items1[2] = tmp15Result;
      obj5.children = items1;
      return closure_8(View, obj5);
    }
    tmp15Result = tmp11;
    if (tmp11 == null) {
      tmp15Result = tmp13;
    }
  }
  const tmp3Result = guildId(editProject[15]);
}
