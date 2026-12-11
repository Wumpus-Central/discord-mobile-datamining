// discord_app/modules/collectibles/native/CollectiblesBadges.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import LockIcon from "../../../design/components/Icon/native/redesign/generated/LockIcon.tsx";
import NitroWheelIcon from "../../../design/components/Icon/native/redesign/generated/NitroWheelIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  badgeTextUppercase: { textTransform: "uppercase" },
  badgeSurfaceDarkMode: { backgroundColor: nativeDefault.colors.WHITE },
  badgeSurfaceLightMode: null,
  newIconBadge: null,
  limitedTimeBadge: null,
  lockIconBadge: null,
  badgePill: null,
  iconTextBadge: null,
};
const obj3 = { backgroundColor: nativeDefault.colors.WHITE };
obj2.badgeSurfaceLightMode = { backgroundColor: nativeDefault.colors.BADGE_PRIMARY_BACKGROUND };
const obj4 = { backgroundColor: nativeDefault.colors.BADGE_PRIMARY_BACKGROUND };
obj2.newIconBadge = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: 6,
  paddingVertical: 2,
};
const obj5 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: 6,
  paddingVertical: 2,
};
obj2.limitedTimeBadge = {
  backgroundColor: nativeDefault.colors.WHITE,
  borderRadius: nativeDefault.radii.md,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
const obj6 = {
  backgroundColor: nativeDefault.colors.WHITE,
  borderRadius: nativeDefault.radii.md,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.lockIconBadge = {
  backgroundColor: nativeDefault.colors.ICON_OVERLAY_DARK,
  padding: 5,
  borderRadius: nativeDefault.radii.round,
};
const obj7 = {
  backgroundColor: nativeDefault.colors.ICON_OVERLAY_DARK,
  padding: 5,
  borderRadius: nativeDefault.radii.round,
};
obj2.badgePill = {
  paddingHorizontal: nativeDefault.space.PX_4,
  paddingVertical: 1.5,
  borderRadius: nativeDefault.radii.round,
  flexShrink: 1,
};
const obj8 = {
  paddingHorizontal: nativeDefault.space.PX_4,
  paddingVertical: 1.5,
  borderRadius: nativeDefault.radii.round,
  flexShrink: 1,
};
obj2.iconTextBadge = {
  flexDirection: "row",
  alignItems: "center",
  gap: 4,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: 2,
  borderRadius: nativeDefault.radii.round,
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesBadges.tsx");

export function NewBadge(style) {
  const tmp = closure_6();
  const obj = { style: null, children: null };
  items = [tmp.newIconBadge, style.style];
  obj.style = items;
  const obj2 = {
    variant: "body-sm/semibold",
    color: "text-overlay-light",
    style: tmp.badgeTextUppercase,
    children: null,
  };
  const intl = util.intl;
  obj2.children = intl.string(util.t.y2b7CA);
  obj.children = React4(Text_Text.Text, obj2);
  return React4(View, obj);
}
export function LockBadge(style) {
  const obj = { style: null, children: null };
  items = [closure_6().lockIconBadge, style.style];
  obj.style = items;
  obj.children = React4(LockIcon.LockIcon, { size: "sm", color: nativeDefault.colors.WHITE });
  return React4(View, obj);
}
export function PremiumBadge(style) {
  const obj = { style: null, children: null };
  items = [closure_6().lockIconBadge, style.style];
  obj.style = items;
  obj.children = React4(NitroWheelIcon.NitroWheelIcon, { size: "sm", color: nativeDefault.colors.WHITE });
  return React4(View, obj);
}
export function LimitedTimeBadge(style) {
  const tmp = closure_6();
  const obj = { style: null, children: null };
  items = [tmp.limitedTimeBadge, style.style];
  obj.style = items;
  const obj2 = {
    variant: "body-xs/semibold",
    color: "text-overlay-dark",
    style: tmp.badgeTextUppercase,
    children: null,
  };
  const intl = util.intl;
  obj2.children = intl.string(util.t["h/uBCR"]);
  obj.children = React4(Text_Text.Text, obj2);
  return React4(View, obj);
}
export function IconBadgePill(isDark) {
  isDark = isDark.isDark;
  ({ icon, accessibilityLabel } = isDark);
  const tmp = closure_6();
  items = [tmp.badgePill];
  const obj = { style: items, accessibilityLabel, children: null };
  items[1] = isDark ? tmp.badgeSurfaceDarkMode : tmp.badgeSurfaceLightMode;
  let str = "white";
  if (isDark) {
    str = "black";
  }
  obj.children = React4(icon, { size: "xs", color: str });
  return React4(View, obj);
}
export function IconTextBadge(isDark) {
  isDark = isDark.isDark;
  ({ icon, label } = isDark);
  const tmp = closure_6();
  items = [tmp.iconTextBadge];
  const obj = { style: items, children: null };
  items[1] = isDark ? tmp.badgeSurfaceDarkMode : tmp.badgeSurfaceLightMode;
  let str = "white";
  if (isDark) {
    str = "black";
  }
  const items1 = [React4(icon, { size: "xs", color: str })];
  let str2 = "text-overlay-light";
  if (isDark) {
    str2 = "text-overlay-dark";
  }
  items1[1] = React4(Text_Text.Text, {
    variant: "body-xs/semibold",
    color: str2,
    style: tmp.badgeTextUppercase,
    children: label,
  });
  obj.children = items1;
  return hasOwnProperty(View, obj);
}
