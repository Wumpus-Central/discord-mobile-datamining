// discord_app/modules/conjure/rail/native/ConjurePinnedAppSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import pinConjureApp from "pinConjureApp.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureProjectIconDefault from "../../projects/native/ConjureProjectIcon.tsx";
import useConjureProjectInteractiveTargetsDefault from "../useConjureProjectInteractiveTargets.tsx";
import ConjureSurfaceOrderSheet from "ConjureSurfaceOrderSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const ConjurePinnedAppSheet = "ConjurePinnedAppSheet";
const createStyles = fn(5398);
let obj2 = {
  header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  title: { flex: 1 },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/native/ConjurePinnedAppSheet.tsx");

export default function ConjurePinnedAppSheet(project) {
  project = project.project;
  const tmp = closure_7();
  let result = project(11050).projectHasFrameSurface(project);
  let obj = project(11050);
  const projectHasBotSurfaceResult = project(11050).projectHasBotSurface(project);
  const obj2 = project(11050);
  const result1 = project(11050).projectHasProfileWidgetSurface(project);
  const obj4 = { dismissAccessibilityLabel: null, children: null };
  const intl = project(1114).intl;
  obj4.dismissAccessibilityLabel = intl.string(_modDef4499.OsD9T0);
  const obj5 = { style: tmp.header, children: null };
  items = [
    closure_4(ConjureProjectIconDefault, { project, size: "card" }),
    closure_4(project(5926).Text, {
      variant: "heading-lg/semibold",
      accessibilityRole: "header",
      lineClamp: 1,
      style: tmp.title,
      children: project.name,
    }),
  ];
  obj5.children = items;
  const items1 = [closure_5(View, obj5), , ,];
  if (!result) {
    if (!projectHasBotSurfaceResult) {
      let tmp8Result = null;
    }
    items1[1] = tmp8Result;
    let tmp9Result = null;
    if (useConjureProjectInteractiveTargetsDefault(project, { connect: false }).canReorder) {
      const obj7 = { label: null, icon: null, onPress: null };
      const intl5 = tmp2(1114).intl;
      obj7.label = intl5.string(_modDef4499["i/26hH"]);
      const obj8 = { IconComponent: tmp2(13803).ArrowsUpDownIcon };
      obj7.icon = closure_4(tmp2(7035).TableRowIcon, obj8);
      obj7.onPress = function onPress() {
        ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
        const result = ConjureSurfaceOrderSheet.openConjureSurfaceOrderSheet(project);
      };
      tmp9Result = closure_4(tmp2(7023).TableRow, obj7);
    }
    const obj9 = { hasIcons: true, children: null };
    const items2 = [tmp9Result, ,];
    const obj10 = { label: null, icon: null, onPress: null };
    const intl6 = tmp2(1114).intl;
    obj10.label = intl6.string(_modDef4499.jMMrDM);
    const obj11 = { IconComponent: tmp2(11170).MagicWandIcon };
    obj10.icon = closure_4(tmp2(7035).TableRowIcon, obj11);
    obj10.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      const result = pinConjureApp.openConjurePinnedAppNative(project.id, { edit: true });
    };
    items2[1] = closure_4(tmp2(7023).TableRow, obj10);
    const obj12 = { label: null, icon: null, onPress: null };
    const intl7 = tmp2(1114).intl;
    obj12.label = intl7.string(_modDef4499.FzfmQ8);
    const obj13 = { IconComponent: tmp2(10947).SettingsIcon };
    obj12.icon = closure_4(tmp2(7035).TableRowIcon, obj13);
    obj12.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      const result = ConjureSettingsSheet.openConjureProjectSettings(project.id, undefined);
    };
    items2[2] = closure_4(tmp2(7023).TableRow, obj12);
    obj9.children = items2;
    items1[2] = closure_5(tmp2(7114).TableRowGroup, obj9);
    const obj14 = { hasIcons: true, children: null };
    const obj15 = { label: null, icon: null, onPress: null };
    const intl8 = tmp2(1114).intl;
    obj15.label = intl8.string(_modDef4499.fQk4Zq);
    const obj16 = { IconComponent: tmp2(15204).PinUprightSlashIcon };
    obj15.icon = closure_4(tmp2(7035).TableRowIcon, obj16);
    obj15.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      pinConjureApp.unpinConjureApp(project.id);
    };
    obj14.children = closure_4(tmp2(7023).TableRow, obj15);
    items1[3] = closure_4(tmp2(7114).TableRowGroup, obj14);
    obj4.children = items1;
    return closure_5(project(7877).ActionSheet, obj4);
  }
  let tmp9Result4 = null;
  if (result) {
    const obj17 = { label: null, icon: null, onPress: null };
    const intl2 = tmp2(1114).intl;
    obj17.label = intl2.string(_modDef4499.qpnmTJ);
    const obj18 = { IconComponent: tmp2(6997).AppsIcon };
    obj17.icon = closure_4(tmp2(7035).TableRowIcon, obj18);
    obj17.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      const result = pinConjureApp.openConjurePinnedAppNative(project.id, { openApp: true });
    };
    tmp9Result4 = closure_4(tmp2(7023).TableRow, obj17);
  }
  const items3 = [tmp9Result4, ,];
  let tmp9Result5 = null;
  if (projectHasBotSurfaceResult) {
    const obj19 = { label: null, icon: null, onPress: null };
    const intl3 = tmp2(1114).intl;
    obj19.label = intl3.string(_modDef4499["1IDTvc"]);
    const obj20 = { IconComponent: tmp2(6962).ChatIcon };
    obj19.icon = closure_4(tmp2(7035).TableRowIcon, obj20);
    obj19.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      const result = pinConjureApp.openConjurePinnedAppNative(project.id, { openBotChat: true });
    };
    tmp9Result5 = closure_4(tmp2(7023).TableRow, obj19);
  }
  items3[1] = tmp9Result5;
  let tmp9Result6 = null;
  if (result1) {
    const obj21 = { label: null, icon: null, onPress: null };
    const intl4 = tmp2(1114).intl;
    obj21.label = intl4.string(_modDef4499["G1zp9+"]);
    const obj22 = { IconComponent: tmp2(11282).UserIcon };
    obj21.icon = closure_4(tmp2(7035).TableRowIcon, obj22);
    obj21.onPress = function onPress() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePinnedAppSheet);
      const result = project(11030).openOwnProfileWidgets();
    };
    tmp9Result6 = closure_4(tmp2(7023).TableRow, obj21);
  }
  items3[2] = tmp9Result6;
  tmp8Result = closure_5(tmp2(7114).TableRowGroup, { hasIcons: true, children: items3 });
  const obj3 = project(11050);
  const obj6 = {
    variant: "heading-lg/semibold",
    accessibilityRole: "header",
    lineClamp: 1,
    style: tmp.title,
    children: project.name,
  };
}
export const CONJURE_PINNED_APP_SHEET_KEY = "ConjurePinnedAppSheet";
