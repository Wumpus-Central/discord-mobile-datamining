// discord_app/modules/conjure/rail/native/ConjureSurfaceOrderSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
class ConjureSurfaceOrderSheet {
  constructor(arg0) {
    project = global.project;
    closure_1 = undefined;
    orderedTargets = undefined;
    move = undefined;
    save = undefined;
    closure_1 = closure_8();
    obj = project(orderedTargets[6]);
    conjureSurfaceOrderDraft = obj.useConjureSurfaceOrderDraft(project);
    orderedTargets = conjureSurfaceOrderDraft.orderedTargets;
    ({ move, save } = conjureSurfaceOrderDraft);
    items = [];
    items[0] = save;
    callback = move.useCallback(() => {
      save();
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureSurfaceOrderSheet);
    }, items);
    obj1 = { dismissAccessibilityLabel: null, children: null };
    intl = project(orderedTargets[8]).intl;
    obj1.dismissAccessibilityLabel = intl.string(closure_1(orderedTargets[9]).OsD9T0);
    obj9 = { spacing: closure_1(orderedTargets[4]).space.PX_16, children: null };
    obj10 = { spacing: closure_1(orderedTargets[4]).space.PX_4, children: null };
    obj11 = { variant: "heading-lg/semibold", accessibilityRole: "header", children: null };
    intl2 = project(orderedTargets[8]).intl;
    obj11.children = intl2.string(closure_1(orderedTargets[9])["i/26hH"]);
    items1 = [,];
    items1[0] = jsx(project(orderedTargets[11]).Text, obj11);
    obj12 = { variant: "body-sm/normal", color: "text-subtle", children: null };
    intl3 = project(orderedTargets[8]).intl;
    obj12.children = intl3.string(closure_1(orderedTargets[9]).M6fiPx);
    items1[1] = jsx(project(orderedTargets[11]).Text, obj12);
    obj10.children = items1;
    items2 = [, ,];
    items2[0] = jsxs(project(orderedTargets[10]).Stack, obj10);
    obj13 = {
      spacing: closure_1(orderedTargets[4]).space.PX_8,
      children: orderedTargets.map((mode, index) => {
        project = index;
        const obj = project(orderedTargets[12]);
        const previewTargetKeyResult = project(orderedTargets[12]).previewTargetKey(mode);
        const conjureInteractiveTargetLabel = project(orderedTargets[6]).getConjureInteractiveTargetLabel(
          mode,
          project.name,
        );
        if ("bot" === mode.mode) {
          let AppsIcon = tmp(orderedTargets[13]).ChatIcon;
        } else {
          AppsIcon = tmp(orderedTargets[14]).AppsIcon;
        }
        const obj3 = { style: closure_1.row, children: null };
        const obj2 = project(orderedTargets[6]);
        items = [
          closure_1_5(AppsIcon, { size: "sm", color: closure_1(orderedTargets[4]).colors.INTERACTIVE_ICON_DEFAULT }),
          ,
        ];
        const obj5 = { style: closure_1.labelGroup, children: null };
        const items1 = [
          closure_1_5(project(orderedTargets[11]).Text, {
            variant: "body-md/medium",
            color: "text-strong",
            lineClamp: 1,
            style: closure_1.label,
            children: conjureInteractiveTargetLabel,
          }),
        ];
        let tmp8Result = null;
        if (0 === index) {
          const obj7 = { style: closure_1.primaryBadge, children: null };
          const obj8 = { variant: "body-xs/semibold", color: "text-subtle", children: null };
          const intl = tmp(orderedTargets[8]).intl;
          obj8.children = intl.string(closure_1(orderedTargets[9]).yEPeK4);
          obj7.children = closure_1_5(tmp(orderedTargets[11]).Text, obj8);
          tmp8Result = closure_1_5(save, obj7);
        }
        items1[1] = tmp8Result;
        obj5.children = items1;
        items[1] = closure_1_6(save, obj5);
        const obj9 = { style: closure_1.controls, children: null };
        const obj10 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_5(project(orderedTargets[16]).ArrowSmallUpIcon, {}),
          accessibilityLabel: null,
          disabled: null,
          onPress: null,
        };
        const intl2 = tmp(orderedTargets[8]).intl;
        obj10.accessibilityLabel = intl2.formatToPlainString(closure_1(orderedTargets[9]).H4l0Rc, {
          name: conjureInteractiveTargetLabel,
        });
        obj10.disabled = 0 === index;
        obj10.onPress = function onPress() {
          return c3(closure_0, closure_0 - 1);
        };
        const items2 = [closure_1_5(project(orderedTargets[15]).IconButton, obj10)];
        const obj11 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_5(project(orderedTargets[17]).ArrowSmallDownIcon, {}),
          accessibilityLabel: null,
          disabled: null,
          onPress: null,
        };
        const intl3 = tmp(orderedTargets[8]).intl;
        obj11.accessibilityLabel = intl3.formatToPlainString(closure_1(orderedTargets[9])["PD+a67"], {
          name: conjureInteractiveTargetLabel,
        });
        obj11.disabled = index === orderedTargets.length - 1;
        obj11.onPress = function onPress() {
          return c3(closure_0, closure_0 + 1);
        };
        items2[1] = closure_1_5(project(orderedTargets[15]).IconButton, obj11);
        obj9.children = items2;
        items[2] = closure_1_6(save, obj9);
        obj3.children = items;
        return closure_1_6(save, obj3, previewTargetKeyResult);
      }),
    };
    items2[1] = jsx(project(orderedTargets[10]).Stack, obj13);
    obj14 = { variant: "primary", text: null, disabled: null, onPress: null };
    intl4 = project(orderedTargets[8]).intl;
    obj14.text = intl4.string(project(orderedTargets[8]).t["R3BPH+"]);
    obj14.disabled = orderedTargets.length < 2;
    obj14.onPress = callback;
    items2[2] = jsx(project(orderedTargets[18]).Button, obj14);
    obj9.children = items2;
    obj1.children = jsxs(project(orderedTargets[10]).Stack, obj9);
    return jsx(project(orderedTargets[7]).ActionSheet, obj1);
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const ConjureSurfaceOrderSheet = "ConjureSurfaceOrderSheet";
const createStyles = fn(5398);
let obj2 = {
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  labelGroup: null,
  label: null,
  primaryBadge: null,
  controls: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.labelGroup = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.label = { flexShrink: 1 };
let obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.primaryBadge = {
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj5 = {
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.controls = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const React5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/rail/native/ConjureSurfaceOrderSheet.tsx");

export default ConjureSurfaceOrderSheet;
export const CONJURE_SURFACE_ORDER_SHEET_KEY = "ConjureSurfaceOrderSheet";
export function openConjureSurfaceOrderSheet(project) {
  const obj2 = { key: ConjureSurfaceOrderSheet, content: hasOwnProperty(ConjureSurfaceOrderSheet, { project }) };
  ActionSheetActionCreators.showActionSheet(obj2);
}
