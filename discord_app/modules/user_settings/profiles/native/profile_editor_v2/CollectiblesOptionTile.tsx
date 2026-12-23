// discord_app/modules/user_settings/profiles/native/profile_editor_v2/CollectiblesOptionTile.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import HapticUtils from "../../../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../../../haptics/HapticFeedbackTypes.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  tile: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderRadius: nativeDefault.radii.sm,
    overflow: "hidden",
  },
  border: null,
  selectedBorder: null,
  badge: null,
  badgeFill: null,
};
const rect = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  borderRadius: nativeDefault.radii.sm,
};
obj2.border = rect;
let obj3 = {
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
};
obj2.selectedBorder = { borderWidth: 2, borderColor: nativeDefault.colors.BORDER_FOCUS };
let size = {
  position: "absolute",
  top: -4,
  right: -4,
  width: 24,
  height: 24,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderRadius: nativeDefault.radii.round,
};
obj2.badge = size;
let obj4 = { borderWidth: 2, borderColor: nativeDefault.colors.BORDER_FOCUS };
obj2.badgeFill = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  borderRadius: nativeDefault.radii.round,
};
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/CollectiblesOptionTile.tsx",
);

export function CollectiblesOptionTile(onSelect) {
  ({ size, isSelected } = onSelect);
  onSelect = onSelect.onSelect;
  const badge = onSelect.badge;
  ({ name, imageDescription, children } = onSelect);
  const tmp = closure_7();
  const radioA11yNative = isSelected(5430).useRadioA11yNative({ selected: isSelected });
  if (null == badge) {
    items = [name, ,];
    let label;
    if (undefined != null) {
      label = undefined.label;
    }
    items[1] = label;
    items[2] = imageDescription;
    const found = items.filter(isSelected(1258).isNotNullish);
    let icon;
    const joined = found.join(", ");
    if (undefined != null) {
      icon = undefined.icon;
    }
    const items1 = [isSelected, onSelect];
    const obj2 = { style: null, children: null };
    const size1 = { width: size, height: size };
    obj2.style = size1;
    const callback = noop.useCallback(() => {
      if (!isSelected) {
        const result = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        onSelect();
      }
    }, items1);
    const obj3 = {
      onPress: callback,
      accessibilityRole: tmp5,
      accessibilityState: tmp6,
      accessibilityLabel: joined,
      style: null,
      children: null,
    };
    const items2 = [tmp.tile];
    const size2 = { width: size, height: size };
    items2[1] = size2;
    obj3.style = items2;
    const items3 = [children];
    const items4 = [tmp.border];
    let selectedBorder = null;
    if (isSelected) {
      selectedBorder = tmp.selectedBorder;
    }
    const obj4 = { style: null, pointerEvents: "none" };
    items4[1] = selectedBorder;
    obj4.style = items4;
    items3[1] = closure_5(View, obj4);
    obj3.children = items3;
    const items5 = [closure_6(isSelected(7029).PressableHighlight, obj3)];
    let tmp16Result = null;
    if (null != icon) {
      const obj5 = { style: tmp.badge, pointerEvents: "none", children: null };
      const obj6 = { style: tmp.badgeFill, children: null };
      const obj7 = { size: "xs", color: onSelect(575).colors.ICON_DEFAULT };
      obj6.children = closure_5(icon, obj7);
      obj5.children = closure_5(View, obj6);
      tmp16Result = closure_5(View, obj5);
    }
    items5[1] = tmp16Result;
    obj2.children = items5;
    return closure_6(View, obj2);
  } else if ("locked" === badge) {
    const obj8 = { icon: isSelected(6983).LockIcon, label: null };
    const intl = isSelected(1114).intl;
    obj8.label = intl.string(isSelected(1114).t.Ac5fm1);
  } else if ("nitro" === badge) {
    const obj9 = { icon: isSelected(8914).NitroWheelIcon, label: null };
    const intl2 = isSelected(1114).intl;
    obj9.label = intl2.string(isSelected(1114).t.X3Ekj8);
  }
  let obj = isSelected(5430);
}
