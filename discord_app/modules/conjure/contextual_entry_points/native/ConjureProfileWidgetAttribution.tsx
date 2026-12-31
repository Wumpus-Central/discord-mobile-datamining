// discord_app/modules/conjure/contextual_entry_points/native/ConjureProfileWidgetAttribution.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openConjureProjectInBuilderDefault from "../../projects/openConjureProjectInBuilder.native.tsx";
import openConjureSharedProjectRemixSheetDefault from "../../share/native/openConjureSharedProjectRemixSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const canRemixProject = fn(5552).canRemixProject;
const CARD_PADDING = fn(7888).CARD_PADDING;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const ConjureProfileWidgetAttribution = "ConjureProfileWidgetAttribution";
const createStyles = fn(5398);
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
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  stacked: { flexDirection: "column", alignItems: "stretch" },
  creator: { flex: 1, minWidth: 0 },
  originalCreator: null,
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
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.originalCreator = { marginTop: nativeDefault.space.PX_4 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/contextual_entry_points/native/ConjureProfileWidgetAttribution.tsx",
);

export default function ConjureProfileWidgetAttribution(application) {
  ({ userId, guildId } = application);
  if (guildId === undefined) {
    guildId = null;
  }
  importDefault = undefined;
  editProject = undefined;
  project = undefined;
  const tmp = closure_10();
  const fontScale = guildId(editProject[8]).useFontScale();
  importDefault = project.useContext(require("ActionSheetContext"));
  const tmp6 = require("useCanShowConjureContextualEntryPoint")(null, ConjureProfileWidgetAttribution);
  let obj = guildId(editProject[8]);
  const obj2 = project;
  let isConjureMobileEnabled = tmp6;
  if (tmp6) {
    isConjureMobileEnabled = obj3.useIsConjureMobileEnabled(tmp6, ConjureProfileWidgetAttribution);
  }
  application = null;
  obj3 = guildId(editProject[11]);
  if (isConjureMobileEnabled) {
    application = application.application;
  }
  const tmp5ResultResult = require("useConjureAppCreator")(application, null, isConjureMobileEnabled);
  ({ creator, originalCreator, project, editProject } = tmp5ResultResult);
  let tmp11 = null;
  if (null == editProject) {
    tmp11 = null;
    if (null != project) {
      tmp11 = null;
      if (canRemixProject(project)) {
        tmp11 = project;
      }
    }
  }
  project = tmp11;
  const callback = obj2.useCallback(() => {
    closure_1(editProject[13]).hideActionSheet();
  }, []);
  if (isConjureMobileEnabled) {
    if (null != editProject) {
      const obj4 = {
        size: "sm",
        variant: "secondary",
        grow: tmp14,
        icon: closure_7(tmp2(tmp3[15]).MagicWandIcon, { size: "xs" }),
        text: null,
        onPress: null,
      };
      const intl2 = tmp2(tmp3[16]).intl;
      obj4.text = intl2.string(tmp2(tmp3[16]).t.bt75uw);
      obj4.onPress = function onPress() {
        openConjureProjectInBuilderDefault(editProject);
      };
      let tmp15 = closure_7(tmp2(tmp3[14]).Button, obj4);
    } else {
      tmp15 = null;
      if (null != tmp11) {
        const obj5 = { size: "sm", variant: "primary", grow: tmp14, text: null, onPress: null };
        const intl = tmp2(tmp3[16]).intl;
        obj5.text = intl.string(tmp5(tmp3[18]).XWgAfc);
        obj5.onPress = function onPress() {
          const stack = ActionSheetStore.getStack();
          const atResult = stack.at(-2);
          guildId = atResult;
          let str = "replaceTopSheet";
          if (1 === stack.length) {
            str = "stack";
          }
          const obj = { stackingBehavior: str, closeParentSheet: null };
          if (null != atResult) {
            let fn = () => closure_1(editProject[13]).hideActionSheet(atResult.key);
          } else if (closure_1 != null) {
            fn = closure_1.close;
          }
          obj.closeParentSheet = fn;
          openConjureSharedProjectRemixSheetDefault(project, guildId, null, obj);
        };
        tmp15 = closure_7(tmp2(tmp3[14]).Button, obj5);
      }
    }
    items = [tmp.footer];
    let stacked = tmp14;
    if (fontScale > 1.2) {
      stacked = null != tmp15;
    }
    if (stacked) {
      stacked = tmp.stacked;
    }
    const obj6 = { style: null, children: null };
    items[1] = stacked;
    obj6.style = items;
    let creator2 = !tmp14;
    if (fontScale <= 1.2) {
      creator2 = tmp.creator;
    }
    const obj7 = { style: creator2, children: null };
    const obj8 = {
      creator,
      guildId,
      introGuildId: null,
      surface: "profile_widget",
      onClose: callback,
      showDivider: false,
      disableProfilePress: null,
      showFallback: null,
    };
    let id;
    if (creator != null) {
      id = creator.id;
    }
    obj8.disableProfilePress = id === userId;
    obj8.showFallback = tmp5ResultResult.isSettled;
    const items1 = [closure_7(tmp5(tmp3[20]), obj8)];
    let tmp20Result = null;
    if (null != creator) {
      tmp20Result = null;
      if (null != originalCreator) {
        const obj9 = { style: tmp.originalCreator, children: null };
        const obj10 = {
          originalCreator,
          guildId,
          onClose: callback,
          disableProfilePress: originalCreator.id === userId,
        };
        obj9.children = closure_7(tmp2(tmp3[20]).ConjureAppOriginalCreator, obj10);
        tmp20Result = closure_7(View, obj9);
      }
    }
    items1[1] = tmp20Result;
    obj7.children = items1;
    const items2 = [closure_8(View, obj7), tmp15];
    obj6.children = items2;
    return closure_8(View, obj6);
  } else {
    return null;
  }
  const tmp5Result = require("useConjureAppCreator");
}
