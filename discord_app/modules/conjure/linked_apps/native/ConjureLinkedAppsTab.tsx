// discord_app/modules/conjure/linked_apps/native/ConjureLinkedAppsTab.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AlertModal from "../../../../design/components/AlertModal/native/AlertModal.native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import TableSwitchRow from "../../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import conjureLinkedAppData from "../conjureLinkedAppData.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function ConnectionSection(purpose) {
  ({ id: require, otherName } = purpose);
  ({
    otherProject,
    sides,
    build,
    editable,
    onBuildChange: dependencyMap,
    onRemove: View,
    onOpenTargetSettings,
  } = purpose);
  c4 = undefined;
  const tmp = closure_8();
  let linkedAppSettingsResult = null;
  if (editable) {
    linkedAppSettingsResult = conjureLinkedAppData.linkedAppSettings(sides, build);
  }
  c4 = linkedAppSettingsResult;
  let linkedAppDataSummaryResult = null;
  if (!editable) {
    linkedAppDataSummaryResult = conjureLinkedAppData.linkedAppDataSummary(sides, build);
  }
  const linkedAppPurposeResult = conjureLinkedAppData.linkedAppPurpose(purpose.purpose);
  const obj4 = { spacing: otherName(575).space.PX_8, children: null };
  const obj5 = { style: tmp.app, children: null };
  if (null != otherProject) {
    const obj6 = { project: otherProject, size: "header" };
    let tmp15 = closure_5(otherName(11303), obj6);
    let tmp14 = closure_5;
  } else {
    tmp14 = closure_5;
    const obj7 = { style: tmp.iconPlaceholder, children: null };
    const obj8 = { size: "xxs", color: otherName(575).colors.INTERACTIVE_ICON_DEFAULT };
    obj7.children = closure_5(AppsIcon.AppsIcon, obj8);
    tmp15 = closure_5(View, obj7);
  }
  items = [
    tmp15,
    tmp14(Text_Text.Text, {
      variant: "body-md/semibold",
      color: "text-strong",
      lineClamp: 1,
      style: tmp.appName,
      children: otherName,
    }),
  ];
  obj5.children = items;
  const items1 = [closure_6(View, obj5), ,];
  let tmp14Result = null;
  if (null != linkedAppPurposeResult) {
    const obj10 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: linkedAppPurposeResult };
    tmp14Result = tmp14(Text_Text.Text, obj10);
  }
  items1[1] = tmp14Result;
  const obj11 = { children: null };
  if (editable) {
    let testDataToggle;
    if (linkedAppSettingsResult != null) {
      testDataToggle = linkedAppSettingsResult.testDataToggle;
    }
    let tmp14Result7 = null;
    if (null != testDataToggle) {
      const obj12 = {
        label: linkedAppSettingsResult.testDataToggle.label,
        subLabel: linkedAppSettingsResult.testDataToggle.description,
        value: linkedAppSettingsResult.testDataToggle.checked,
        onValueChange(arg0) {
          const testDataToggle = _undefined.testDataToggle;
          return dependencyMap(testDataToggle.buildFor(arg0));
        },
      };
      tmp14Result7 = tmp14(TableSwitchRow.TableSwitchRow, obj12);
    }
    const items2 = [tmp14Result7, , ,];
    let prop;
    if (linkedAppSettingsResult != null) {
      prop = linkedAppSettingsResult.legacyLiveUsesPreview;
    }
    let tmp14Result8 = null;
    if (true === prop) {
      const obj13 = { label: null, onPress: null };
      let intl2 = util.intl;
      obj13.label = intl2.string(otherName(4499).oLIrTG);
      obj13.onPress = function onPress() {
        return dependencyMap(_undefined.fixLiveBuild);
      };
      tmp14Result8 = tmp14(TableRow.TableRow, obj13);
    }
    items2[1] = tmp14Result8;
    let tmp14Result9 = null;
    if (null != onOpenTargetSettings) {
      const obj14 = { label: null, arrow: true, onPress: null };
      let intl3 = util.intl;
      const obj15 = { target: sides.target };
      obj14.label = intl3.formatToPlainString(otherName(4499).DfBXSF, obj15);
      obj14.onPress = onOpenTargetSettings;
      tmp14Result9 = tmp14(TableRow.TableRow, obj14);
    }
    const obj16 = { hasIcons: false, children: null };
    items2[2] = tmp14Result9;
    const obj17 = { label: null, variant: "danger", onPress: null };
    const intl4 = util.intl;
    obj17.label = intl4.string(otherName(4499).bN1S9T);
    obj17.onPress = function confirmRemove() {
      const obj2 = {
        key: "ConjureRemoveLinkedApp-" + closure_1_0,
        title: null,
        content: null,
        confirmText: null,
        variant: "destructive",
        onConfirm: null,
      };
      const intl = util.intl;
      obj2.title = intl.formatToPlainString(_modDef4499.zSfIvv, { name: otherName });
      const intl2 = util.intl;
      obj2.content = intl2.formatToPlainString(_modDef4499["7TX+mR"], { name: otherName });
      const intl3 = util.intl;
      obj2.confirmText = intl3.string(_modDef4499.vDZEGQ);
      obj2.onConfirm = onConfirm;
      AlertModal.showConfirmModal(obj2);
    };
    items2[3] = tmp14(TableRow.TableRow, obj17);
    obj16.children = items2;
    const items3 = [closure_6(TableRowGroup.TableRowGroup, obj16)];
    let note;
    if (linkedAppSettingsResult != null) {
      note = linkedAppSettingsResult.note;
    }
    let tmp14Result10 = null;
    if (null != note) {
      const obj18 = { variant: "body-sm/normal", color: "text-muted", children: linkedAppSettingsResult.note };
      tmp14Result10 = tmp14(Text_Text.Text, obj18);
    }
    items3[1] = tmp14Result10;
    obj11.children = items3;
    let tmp21 = obj11;
  } else {
    let tmp14Result11 = null;
    if (null != linkedAppDataSummaryResult) {
      const obj19 = { variant: "body-sm/normal", color: "text-subtle", children: linkedAppDataSummaryResult };
      tmp14Result11 = tmp14(Text_Text.Text, obj19);
    }
    const items4 = [tmp14Result11];
    let tmp14Result12 = null;
    if (null != onOpenTargetSettings) {
      const obj20 = { hasIcons: false, children: null };
      const obj21 = { label: null, arrow: true, onPress: null };
      let intl = util.intl;
      const obj22 = { target: sides.target };
      obj21.label = intl.formatToPlainString(otherName(4499).DfBXSF, obj22);
      obj21.onPress = onOpenTargetSettings;
      obj20.children = tmp14(TableRow.TableRow, obj21);
      tmp14Result12 = tmp14(TableRowGroup.TableRowGroup, obj20);
    }
    items4[1] = tmp14Result12;
    obj11.children = items4;
    tmp21 = obj11;
  }
  items1[2] = closure_6(closure_7, tmp21);
  obj4.children = items1;
  return closure_6(Stack_Stack.Stack, obj4);
}
const View = fn(17).View;
const canPublishProject = fn(5552).canPublishProject;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  app: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 },
  appName: { flexShrink: 1 },
  iconPlaceholder: null,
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
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/native/ConjureLinkedAppsTab.tsx");

export default function ConjureLinkedAppsTab(linkedApps) {
  linkedApps = linkedApps.linkedApps;
  ({ onOpenSettings: importDefault, onConnectApp } = linkedApps);
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  ({
    callers,
    targets,
    projects: c2,
    names: c3,
    failed,
    setBuild: c4,
    remove: c5,
    setTargetBuild: c6,
    removeTarget: c7,
  } = linkedApps);
  let tmp = 0 === callers.length;
  if (tmp) {
    tmp = 0 === targets.length;
  }
  let obj = { spacing: null, children: null };
  const space = nativeDefault.space;
  if (tmp) {
    obj.spacing = space.PX_16;
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", children: null };
    const intl5 = tmp3(1114).intl;
    obj2.children = intl5.string(_modDef4499.HLPZMu);
    items = [c5(tmp3(5925).Text, obj2), ,];
    const obj3 = { hasIcons: false, children: null };
    const obj4 = { label: null, subLabel: null };
    const intl6 = tmp3(1114).intl;
    obj4.label = intl6.string(_modDef4499.fRTWn2);
    const intl7 = tmp3(1114).intl;
    obj4.subLabel = intl7.string(_modDef4499.p7G7PQ);
    const items1 = [c5(tmp3(7022).TableRow, obj4)];
    const obj5 = { label: null, subLabel: null };
    const intl8 = tmp3(1114).intl;
    obj5.label = intl8.string(_modDef4499["5/XYee"]);
    const intl9 = tmp3(1114).intl;
    obj5.subLabel = intl9.string(_modDef4499.rdQhKP);
    items1[1] = c5(tmp3(7022).TableRow, obj5);
    obj3.children = items1;
    items[1] = tmp2(tmp3(7113).TableRowGroup, obj3);
    let tmp18Result = null;
    if (null != onConnectApp) {
      const obj6 = { variant: "primary", size: "sm", text: null, onPress: null };
      const intl10 = tmp3(1114).intl;
      obj6.text = intl10.string(_modDef4499["6ZzPbr"]);
      obj6.onPress = onConnectApp;
      tmp18Result = tmp18(tmp3(5939).Button, obj6);
    }
    items[2] = tmp18Result;
    obj.children = items;
    let tmp17 = obj;
    tmp18 = c5;
  } else {
    obj.spacing = space.PX_24;
    let tmp2Result = null;
    if (callers.length > 0) {
      const obj7 = { spacing: nativeDefault.space.PX_16, children: null };
      const obj8 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: null };
      const intl = tmp3(1114).intl;
      obj8.children = intl.string(_modDef4499.uLPdNT);
      const items2 = [
        c5(tmp3(5925).Text, obj8),
        callers.map((project_id) => {
          const obj = {
            id: "caller-" + project_id.project_id,
            otherName: _undefined2[project_id.project_id],
            otherProject: null,
            sides: null,
            build: null,
            purpose: null,
            editable: true,
            onBuildChange: null,
            onRemove: null,
          };
          let tmp3 = _undefined[project_id.project_id];
          if (tmp3 == null) {
            tmp3 = null;
          }
          obj.otherProject = tmp3;
          obj.sides = linkedApps(_undefined[6]).linkedAppCallerSides(project_id, project_id);
          ({ build: obj.build, purpose: obj.purpose } = project_id);
          obj.onBuildChange = function onBuildChange(arg0) {
            return c4(project_id.project_id, arg0);
          };
          obj.onRemove = function onRemove() {
            return c5(project_id.project_id);
          };
          return _undefined(ConnectionSection, obj, project_id.project_id);
        }),
      ];
      obj7.children = items2;
      tmp2Result = tmp2(tmp3(5924).Stack, obj7);
    }
    const items3 = [tmp2Result, , ,];
    let tmp2Result2 = null;
    if (targets.length > 0) {
      const obj9 = { spacing: nativeDefault.space.PX_16, children: null };
      const obj10 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: null };
      const intl2 = tmp3(1114).intl;
      obj10.children = intl2.string(_modDef4499.L3Bf1s);
      const items4 = [
        c5(tmp3(5925).Text, obj10),
        targets.map((project_id) => {
          let tmp = _undefined[project_id.project_id];
          if (tmp == null) {
            tmp = null;
          }
          let tmp2 = null != tmp;
          if (tmp2) {
            tmp2 = _undefined3(tmp);
          }
          if (tmp2) {
            tmp2 = null != c6;
          }
          if (tmp2) {
            tmp2 = null != c7;
          }
          const obj = {
            id: "target-" + project_id.project_id,
            otherName: _undefined2[project_id.project_id],
            otherProject: tmp,
            sides: linkedApps(_undefined[6]).linkedAppTargetSides(project_id, project_id),
            build: null,
            purpose: null,
            editable: tmp2,
            onBuildChange(arg0) {
              let tmpResult;
              if (c6 != null) {
                tmpResult = tmp(project_id.project_id, arg0);
              }
              return tmpResult;
            },
            onRemove() {
              let tmpResult;
              if (c7 != null) {
                tmpResult = tmp(project_id.project_id);
              }
              return tmpResult;
            },
            onOpenTargetSettings: null,
          };
          ({ build: obj.build, purpose: obj.purpose } = project_id);
          let fn;
          if (null != tmp) {
            if (_undefined3(tmp)) {
              fn = () => importDefault(project_id.project_id);
            }
          }
          obj.onOpenTargetSettings = fn;
          return _undefined(ConnectionSection, obj, project_id.project_id);
        }),
      ];
      obj9.children = items4;
      tmp2Result2 = tmp2(tmp3(5924).Stack, obj9);
    }
    items3[1] = tmp2Result2;
    let tmp11 = null;
    if (null != onConnectApp) {
      const obj11 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl3 = tmp3(1114).intl;
      obj11.text = intl3.string(_modDef4499.v3ACTL);
      obj11.onPress = onConnectApp;
      tmp11 = c5(tmp3(5939).Button, obj11);
    }
    items3[2] = tmp11;
    if (!failed) {
      if (!linkedApps.saved) {
        items3[3] = null;
        obj.children = items3;
        tmp17 = obj;
      }
    }
    let str = "text-muted";
    if (failed) {
      str = "text-feedback-critical";
    }
    const obj12 = {
      variant: "body-sm/normal",
      color: str,
      accessibilityRole: null,
      accessibilityLiveRegion: null,
      children: null,
    };
    let str2;
    if (failed) {
      str2 = "alert";
    }
    obj12.accessibilityRole = str2;
    let str3 = "polite";
    if (failed) {
      str3 = "assertive";
    }
    obj12.accessibilityLiveRegion = str3;
    const intl4 = tmp3(1114).intl;
    const tmp5Result = _modDef4499;
    obj12.children = intl4.string(failed ? tmp5Result.dIEOrl : tmp5Result["/d6saK"]);
    c5(tmp3(5925).Text, obj12);
  }
  return c6(linkedApps(5924).Stack, tmp17);
}
