// discord_app/modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ChevronSmallRightIcon2 from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallRightIcon.tsx";
import ChevronSmallDownIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: closure_6 } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5238);
let obj2 = {
  root: { gap: PX_8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  },
  headerTrailing: null,
  headerToggle: null,
  headerToggleExpanded: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.headerTrailing = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.headerToggle = { minHeight: 44 - 2 * PX_12 };
obj2.headerToggleExpanded = { marginBottom: PX_12 - PX_8 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx");

export default function ConjureNativeCollapsibleSection(showHeader) {
  let flag = showHeader.showHeader;
  ({ title, meta } = showHeader);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = showHeader.superseded;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = showHeader.expanded;
  if (flag3 === undefined) {
    flag3 = true;
  }
  const onToggleExpanded = showHeader.onToggleExpanded;
  let obj = closure_8();
  if (flag3) {
    let ChevronSmallRightIcon = ChevronSmallDownIcon.ChevronSmallDownIcon;
    let PressableScale = dependencyMap;
    let items3 = require;
  } else {
    ChevronSmallRightIcon = ChevronSmallRightIcon2.ChevronSmallRightIcon;
    PressableScale = dependencyMap;
    items3 = require;
  }
  if (flag2) {
    flag2 = null != onToggleExpanded;
  }
  items = [React4(items3(5759).Text, { variant: "body-sm/medium", color: "text-subtle", children: title })];
  const obj2 = { style: obj.headerTrailing, children: null };
  const items1 = [meta];
  let tmp6Result = null;
  if (flag2) {
    const obj3 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    tmp6Result = React4(ChevronSmallRightIcon, obj3);
  }
  const obj4 = { children: null };
  items1[1] = tmp6Result;
  obj2.children = items1;
  items[1] = hasOwnProperty(View, obj2);
  obj4.children = items;
  const tmp4Result = hasOwnProperty(timestampProducer, obj4);
  const obj5 = { style: obj.root, children: null };
  if (!flag) {
    const items2 = [null];
    let children = null;
    if (flag3) {
      children = showHeader.children;
    }
    items2[1] = children;
    obj5.children = items2;
    return hasOwnProperty(View, obj5);
  } else if (flag2) {
    PressableScale = items3(9152).PressableScale;
    items3 = [, ,];
    ({ header: arr[0], headerToggle: arr[1] } = obj);
    let headerToggleExpanded = flag3;
    if (flag3) {
      headerToggleExpanded = obj.headerToggleExpanded;
    }
    obj = { scaleAmountInPx: 4, style: null, hitSlop: null, accessibilityState: null, onPress: null, children: null };
    items3[2] = headerToggleExpanded;
    obj.style = items3;
    obj.hitSlop = PX_12;
    const obj6 = { expanded: flag3 };
    obj.accessibilityState = obj6;
    obj.onPress = onToggleExpanded;
    obj.children = tmp4Result;
    let tmp6Result2 = React4(PressableScale, obj);
  } else {
    const obj7 = { style: obj.header, children: tmp4Result };
    tmp6Result2 = React4(View, obj7);
  }
}
export function ConjureNativeCollapsibleMeta(arg0) {
  ({ children, accessibilityLabel, accessibilityLiveRegion } = arg0);
  return React4(Text_Text.Text, {
    variant: "body-sm/medium",
    color: "text-muted",
    accessibilityLabel,
    accessibilityLiveRegion,
    children,
  });
}
