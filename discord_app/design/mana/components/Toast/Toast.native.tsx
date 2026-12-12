// discord_app/design/mana/components/Toast/Toast.native.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod15540 from "../../../../../discord_common/js/packages/design/components/Toast/ToastTypes.shared.tsx";
import ToastEntity from "ToastEntity.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let wrapper = {
  success: { color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE, icon: fn(7683).CircleCheckIcon },
  critical: null,
};
let obj2 = { color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE, icon: fn(7683).CircleCheckIcon };
wrapper.critical = { color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL, icon: fn(6974).CircleErrorIcon };
const NOOP = fn(1082).NOOP;
const createStyles = fn(5244);
let closure_10 = createStyles.createStyles((arg0) => {
  wrapper = {
    flexDirection: "row",
    gap: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.md,
    justifyContent: "center",
    alignItems: "center",
    maxWidth: nativeDefault.modules.toast.MAX_WIDTH,
    backgroundColor: null,
  };
  if ("default" === arg0) {
    let BACKGROUND_BASE_LOW = nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST;
  } else {
    BACKGROUND_BASE_LOW = nativeDefault.colors.BACKGROUND_BASE_LOW;
  }
  const obj2 = { wrapper: null, baselayer: null, default: null, success: null, critical: null, icon: null, text: null };
  wrapper.backgroundColor = BACKGROUND_BASE_LOW;
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  obj2.wrapper = wrapper;
  const merged1 = Object.assign(absoluteFill.absoluteFill);
  obj2.baselayer = { borderRadius: nativeDefault.radii.md, borderWidth: 1 };
  const obj3 = { borderRadius: nativeDefault.radii.md, borderWidth: 1 };
  obj2.default = { borderColor: nativeDefault.colors.BORDER_NORMAL };
  const obj4 = { borderColor: nativeDefault.colors.BORDER_NORMAL };
  obj2.success = {
    borderColor: nativeDefault.colors.TOAST_SUCCESS_BORDER,
    backgroundColor: nativeDefault.colors.TOAST_SUCCESS_BACKGROUND,
  };
  const obj5 = {
    borderColor: nativeDefault.colors.TOAST_SUCCESS_BORDER,
    backgroundColor: nativeDefault.colors.TOAST_SUCCESS_BACKGROUND,
  };
  obj2.critical = {
    borderColor: nativeDefault.colors.TOAST_CRITICAL_BORDER,
    backgroundColor: nativeDefault.colors.TOAST_CRITICAL_BACKGROUND,
  };
  obj2.icon = { flexShrink: 0 };
  obj2.text = { flexShrink: 1 };
  return obj2;
});
const size = fn(2);
const result = size.fileFinishedImporting("design/mana/components/Toast/Toast.native.tsx");

export function Toast(variant) {
  let str = variant.variant;
  if (str === undefined) {
    str = "default";
  }
  ({ text, icon } = variant);
  const iconColor = variant.iconColor;
  const secondaryIconColor = variant.secondaryIconColor;
  const tmp = closure_10(str);
  icon = tmp;
  NOOP(text);
  items = [icon, iconColor, secondaryIconColor, tmp.icon, str];
  let obj = { style: tmp.wrapper, children: null };
  let obj2 = { style: null };
  const items1 = [tmp.baselayer, tmp[str]];
  obj2.style = items1;
  const memo = secondaryIconColor.useMemo(() => {
    if (null == obj[str]) {
      obj = _mod15540;
      if (obj.isToastEntity(icon)) {
        const obj3 = { entity: tmp4 };
        return timestampProducer(ToastEntity.ToastEntity, obj3);
      }
      tmp4 = icon;
    }
    icon = undefined;
    if (obj[str] != null) {
      icon = tmp.icon;
    }
    if (icon == null) {
      let tmp9;
      if (!obj2.isToastEntity(icon)) {
        tmp9 = tmp8;
      }
      icon = tmp9;
      obj2 = _mod15540;
      tmp8 = icon;
    }
    if (null == icon) {
      return null;
    } else {
      let color;
      if (tmp != null) {
        color = tmp.color;
      }
      if (color == null) {
        color = iconColor;
      }
      if (color == null) {
        color = nativeDefault.colors.ICON_DEFAULT;
      }
      const obj4 = { color };
      if (null != secondaryIconColor) {
        obj4.secondaryColor = secondaryIconColor;
      }
      const obj5 = { style: icon.icon, size: "sm" };
      const merged = Object.assign(obj4);
      return timestampProducer(icon, obj5);
    }
  }, items);
  const items2 = [closure_6(closure_5, obj2), memo];
  let tmp8 = icon(iconColor[10])(text);
  let tmp6Result = !tmp8;
  if (!tmp8) {
    let obj3 = { variant: "body-md/normal", color: "text-strong", style: tmp.text, children: text };
    tmp6Result = closure_6(str(iconColor[11]).Text, obj3);
  }
  items2[2] = tmp6Result;
  obj.children = items2;
  return closure_7(closure_5, obj);
}
