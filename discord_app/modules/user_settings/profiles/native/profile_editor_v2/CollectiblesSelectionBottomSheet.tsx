// discord_app/modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionBottomSheet.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../../screen/useWindowDimensions.native.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import Sheet_BottomSheet from "../../../../../design/components/Sheet/native/BottomSheet.native.tsx";
import IconButton from "../../../../../design/components/Button/native/IconButton.native.tsx";
import ShopIcon from "../../../../../design/components/Icon/native/redesign/generated/ShopIcon.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const PX_16 = nativeDefault.space.PX_16;
const sum = PX_16 + 24;
const createStyles = fn(5396);
let obj2 = {
  title: { paddingHorizontal: sum + 8, textAlign: "center" },
  shopButton: { position: "absolute", top: 0, bottom: 0, right: PX_16 - 8, justifyContent: "center" },
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionBottomSheet.tsx",
);

export function CollectiblesSelectionBottomSheet(arg0) {
  ({ title, onPressShop } = arg0);
  const merged = Object.assign(arg0, Object.assign({ title: 0, onPressShop: 0 }));
  const tmp2 = closure_6();
  const result = 0.6 * useWindowDimensionsDefault().height;
  const obj = { children: null };
  items = [
    React4(Text_Text.Heading, {
      variant: "heading-md/semibold",
      color: "mobile-text-heading-primary",
      lineClamp: 2,
      style: tmp2.title,
      children: title,
    }),
  ];
  const obj3 = { style: tmp2.shopButton, children: null };
  const obj4 = {
    variant: "icon-only",
    size: "sm",
    icon: React4(ShopIcon.ShopIcon, { size: "md", color: nativeDefault.colors.ICON_DEFAULT }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl = util.intl;
  obj4.accessibilityLabel = intl.string(util.t.fYfGgK);
  obj4.onPress = onPressShop;
  obj3.children = React4(IconButton.IconButton, obj4);
  items[1] = React4(View, obj3);
  obj.children = items;
  const obj2 = {
    variant: "heading-md/semibold",
    color: "mobile-text-heading-primary",
    lineClamp: 2,
    style: tmp2.title,
    children: title,
  };
  const obj5 = { size: "md", color: nativeDefault.colors.ICON_DEFAULT };
  const obj6 = {};
  const merged1 = Object.assign(merged);
  obj6.header = hasOwnProperty(View, obj);
  obj6.scrollable = true;
  obj6.startExpanded = false;
  obj6.startHeight = result;
  obj6.maxHeight = result;
  obj6.backdropOpacity = 0.02;
  return React4(Sheet_BottomSheet.BottomSheet, obj6);
}
