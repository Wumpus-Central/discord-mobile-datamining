// discord_app/modules/conjure/app_build_request/native/ConjureAppBuildRequestCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import ConjureProjectIconDefault from "../../projects/native/ConjureProjectIcon.tsx";
import ConjureAppBuildRequest from "../ConjureAppBuildRequest.tsx";
import ConjureAppBuildRequestProjectsSheetDefault from "ConjureAppBuildRequestProjectsSheet.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ Keyboard: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  card: { marginTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 },
  header: null,
  heading: null,
  targets: null,
  targetChip: null,
  iconPlaceholder: null,
  footer: null,
  footerRightOnly: null,
};
let obj3 = { marginTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
obj2.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.heading = { flex: 1 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.targets = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
let obj5 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj2.targetChip = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let size = {
  alignItems: "center",
  justifyContent: "center",
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj2.iconPlaceholder = size;
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.footer = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: nativeDefault.space.PX_8,
};
obj2.footerRightOnly = { justifyContent: "flex-end" };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_build_request/native/ConjureAppBuildRequestCard.tsx");

export default function ConjureAppBuildRequestCard(arg0) {
  ({ projectId, request, onSent, onInputFocusChange: require } = arg0);
  let conjureAppBuildRequestForm;
  _slicedToArray = undefined;
  noop = undefined;
  ({ canSend, onDismiss } = arg0);
  const tmp = closure_10();
  importDefault = tmp;
  conjureAppBuildRequestForm = require("ConjureAppBuildRequest").useConjureAppBuildRequestForm(
    projectId,
    request,
    canSend,
    onDismiss,
    onSent,
  );
  let tmp5 = conjureAppBuildRequestForm.targets.length > 0;
  if (tmp5) {
    tmp5 = "" !== conjureAppBuildRequestForm.prompt.trim();
  }
  if (tmp5) {
    tmp5 = null == onSent;
  }
  let obj = require("ConjureAppBuildRequest");
  [failed, c3] = noop.useState(!tmp5);
  if (!failed) {
    failed = tmp7;
  }
  if (!failed) {
    failed = conjureAppBuildRequestForm.failed;
  }
  let publishAfterUpdate = conjureAppBuildRequestForm.canPublishTargets;
  if (publishAfterUpdate) {
    publishAfterUpdate = conjureAppBuildRequestForm.publishAfterUpdate;
  }
  const intl = require("util").intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js")["29gr8j"]);
  noop = stringResult;
  if (failed) {
    if (0 === conjureAppBuildRequestForm.targets.length) {
      let summary = request.summary;
    }
    let result = null;
    if (null == onSent) {
      result = require("ConjureAppBuildRequest").appBuildRequestPreviewNote(conjureAppBuildRequestForm.targets);
      const tmp2Result = require("ConjureAppBuildRequest");
    }
    let obj2 = { style: tmp.card, holdsKeyboard: true, children: null };
    let obj3 = { style: tmp.header, children: null };
    let obj4 = { style: tmp.heading, children: null };
    const obj5 = { variant: "body-md/semibold", color: "text-strong", accessibilityRole: "header", children: summary };
    obj4.children = closure_7(require("Text/Text").Text, obj5);
    items = [closure_7(closure_6, obj4)];
    const obj6 = {
      variant: "tertiary",
      size: "sm",
      icon: closure_7(require("XSmallIcon").XSmallIcon, { size: "sm" }),
      onPress: conjureAppBuildRequestForm.dismiss,
      accessibilityLabel: null,
    };
    const intl2 = require("util").intl;
    obj6.accessibilityLabel = intl2.string(tmp10(tmp3[8]).KQUuAZ);
    items[1] = closure_7(require("IconButton").IconButton, obj6);
    obj3.children = items;
    const items1 = [closure_8(closure_6, obj3), , ,];
    if (failed) {
      if (0 === conjureAppBuildRequestForm.projects.length) {
        const obj7 = { variant: "body-sm/normal", color: "text-muted", children: null };
        const intl4 = require("util").intl;
        obj7.children = intl4.string(tmp10(tmp3[8]).TbbzW5);
        let tmp17Result = closure_7(require("Text/Text").Text, obj7);
      } else {
        const obj8 = { title: stringResult, hasIcons: false, children: null };
        if (0 === conjureAppBuildRequestForm.targets.length) {
          const intl3 = require("util").intl;
          let stringResult1 = intl3.string(tmp10(tmp3[8]).twlOb6);
        } else {
          const targets = conjureAppBuildRequestForm.targets;
          const mapped = targets.map((name) => name.name);
          stringResult1 = mapped.join(", ");
        }
        const obj9 = { label: stringResult1, subLabel: null, arrow: true, disabled: null, onPress: null };
        let tmp21;
        if (1 === conjureAppBuildRequestForm.targets.length) {
          const serverName = conjureAppBuildRequestForm.targets[0].serverName;
          tmp21 = serverName;
        }
        obj9.subLabel = tmp21;
        obj9.disabled = conjureAppBuildRequestForm.sending;
        obj9.onPress = function openSheet() {
          hasOwnProperty.dismiss();
          const obj2 = { content: null, key: "ConjureAppBuildRequestProjectSheet", stackingBehavior: "stack" };
          const obj3 = {
            title,
            projects: conjureAppBuildRequestForm.projects,
            initialIds: conjureAppBuildRequestForm.targetIds,
            maxSelected: null,
            onChange: null,
          };
          const obj = ActionSheetActionCreators;
          obj3.maxSelected = ConjureAppBuildRequest.CONJURE_APP_BUILD_MAX_TARGETS;
          obj3.onChange = conjureAppBuildRequestForm.setTargetIds;
          obj2.content = metroImportDefault(ConjureAppBuildRequestProjectsSheetDefault, obj3);
          obj.showActionSheet(obj2);
        };
        obj8.children = closure_7(require("TableRow").TableRow, obj9);
        tmp17Result = closure_7(require("TableRowGroup").TableRowGroup, obj8);
      }
      const items2 = [tmp17Result];
      const obj10 = {
        label: null,
        value: null,
        onChange: null,
        maxLength: null,
        disabled: null,
        onFocus: null,
        onBlur: null,
        errorMessage: null,
      };
      const intl5 = require("util").intl;
      obj10.label = intl5.string(tmp10(tmp3[8]).XZNsDA);
      ({ prompt: obj15.value, setPrompt: obj15.onChange } = conjureAppBuildRequestForm);
      obj10.maxLength = require("ConjureAppBuildRequest").CONJURE_APP_BUILD_PROMPT_MAX_LENGTH;
      obj10.disabled = conjureAppBuildRequestForm.sending;
      obj10.onFocus = function onFocus() {
        let tmpResult;
        if (require != null) {
          tmpResult = tmp(true);
        }
        return tmpResult;
      };
      obj10.onBlur = function onBlur() {
        let tmpResult;
        if (require != null) {
          tmpResult = tmp(false);
        }
        return tmpResult;
      };
      let stringResult2;
      if (conjureAppBuildRequestForm.failed) {
        const intl6 = require("util").intl;
        stringResult2 = intl6.string(tmp10(tmp3[8]).kMZz8G);
      }
      const obj11 = { children: null };
      obj10.errorMessage = stringResult2;
      items2[1] = closure_7(require("TextArea").TextArea, obj10);
      obj11.children = items2;
      let tmp14Result = closure_8(closure_9, obj11);
    } else {
      const obj12 = { spacing: tmp10(tmp3[5]).space.PX_8, children: null };
      const obj13 = { style: tmp.targets, children: null };
      const targets1 = conjureAppBuildRequestForm.targets;
      obj13.children = targets1.map((children) => {
        const obj = { style: targetChip.targetChip, children: null };
        if (null != conjureAppBuildRequestForm.targetProjects[children.projectId]) {
          const obj2 = { project: tmp, size: "header" };
          let tmp9 = metroImportDefault(ConjureProjectIconDefault, obj2);
          let tmp5 = metroImportDefault;
        } else {
          tmp5 = metroImportDefault;
          const obj3 = { style: tmp4.iconPlaceholder, children: null };
          const obj4 = { size: "xxs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
          obj3.children = metroImportDefault(AppsIcon.AppsIcon, obj4);
          tmp9 = metroImportDefault(timestampProducer, obj3);
        }
        items = [
          tmp9,
          tmp5(Text_Text.Text, {
            variant: "body-sm/medium",
            color: "text-strong",
            lineClamp: 1,
            children: children.name,
          }),
        ];
        obj.children = items;
        return React5(timestampProducer, obj, children.projectId);
      });
      const items3 = [closure_7(closure_6, obj13)];
      const obj14 = { variant: "body-sm/normal", color: "text-default", children: request.summary };
      items3[1] = closure_7(require("Text/Text").Text, obj14);
      obj12.children = items3;
      tmp14Result = closure_8(require("Stack/Stack").Stack, obj12);
    }
    items1[1] = tmp14Result;
    if (tmp9) {
      const obj16 = { spacing: tmp10(tmp3[5]).space.PX_4, children: null };
      const obj17 = {
        label: require("ConjureAppBuildRequest").appBuildRequestPublishLabel(conjureAppBuildRequestForm.driftTargets),
        checked: conjureAppBuildRequestForm.publishAfterUpdate,
        onToggle(arg0) {
          if (!conjureAppBuildRequestForm.sending) {
            const result = conjureAppBuildRequestForm.setPublishAfterUpdate(arg0);
          }
        },
      };
      const items4 = [closure_7(require("Checkbox").Checkbox, obj17)];
      if (publishAfterUpdate) {
        const obj18 = {
          variant: "body-xs/normal",
          color: "text-feedback-warning",
          children: require("ConjureAppBuildRequest").appBuildRequestPublishWarning(
            conjureAppBuildRequestForm.driftTargets,
          ),
        };
        let tmp17Result4 = closure_7(require("Text/Text").Text, obj18);
        const tmp2Result7 = require("ConjureAppBuildRequest");
      } else {
        tmp17Result4 = null;
        if (null != result) {
          const obj19 = { variant: "body-xs/normal", color: "text-muted", children: result };
          tmp17Result4 = closure_7(require("Text/Text").Text, obj19);
        }
      }
      items4[1] = tmp17Result4;
      obj16.children = items4;
      closure_8(require("Stack/Stack").Stack, obj16);
      const tmp2Result6 = require("ConjureAppBuildRequest");
    } else {
      let tmp17Result5 = null;
      if (!conjureAppBuildRequestForm.canPublishTargets) {
        tmp17Result5 = null;
        if (!failed) {
          tmp17Result5 = null;
          if (null != result) {
            const obj20 = { variant: "body-xs/normal", color: "text-muted", children: result };
            tmp17Result5 = closure_7(require("Text/Text").Text, obj20);
          }
        }
      }
      items1[2] = tmp17Result5;
      const items5 = [tmp.footer];
      let footerRightOnly = tmp7;
      if (!tmp5) {
        footerRightOnly = tmp.footerRightOnly;
      }
      const obj21 = { style: null, children: null };
      items5[1] = footerRightOnly;
      obj21.style = items5;
      if (!tmp5) {
        const items6 = [null];
        const obj22 = {
          variant: "primary",
          size: "sm",
          text: require("ConjureAppBuildRequest").appBuildRequestSubmitLabel(conjureAppBuildRequestForm.targets),
          disabled: !conjureAppBuildRequestForm.canSubmit,
          loading: null,
          onPress: null,
        };
        ({ sending: obj27.loading, submit: obj27.onPress } = conjureAppBuildRequestForm);
        items6[1] = closure_7(require("components/Button/Button").Button, obj22);
        obj21.children = items6;
        items1[3] = closure_8(closure_6, obj21);
        obj2.children = items1;
        return closure_8(tmp10Result, obj2);
      } else {
        if (failed) {
          const intl7 = require("util").intl;
          let stringResult3 = intl7.string(tmp10(tmp3[8])["h/6q4B"]);
        } else {
          stringResult3 = require("ConjureAppBuildRequest").appBuildRequestSeeMessageLabel(
            conjureAppBuildRequestForm.targets,
          );
          const tmp2Result9 = require("ConjureAppBuildRequest");
        }
        const obj23 = {
          variant: "tertiary",
          size: "sm",
          text: stringResult3,
          disabled: conjureAppBuildRequestForm.sending,
          onPress() {
            return _undefined((arg0) => !arg0);
          },
        };
        closure_7(require("components/Button/Button").Button, obj23);
      }
    }
    tmp10Result = tmp10(tmp3[9]);
  }
  const tmp8 = _slicedToArray(noop.useState(!tmp5), 2);
  tmp9 = conjureAppBuildRequestForm.driftTargets.length > 0;
  summary = require("ConjureAppBuildRequest").appBuildRequestTitle(conjureAppBuildRequestForm.targets, request.summary);
  const tmp2Result10 = require("ConjureAppBuildRequest");
}
