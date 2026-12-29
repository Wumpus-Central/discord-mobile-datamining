// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfile.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import ActionSheetHeaderBar from "../../../../design/components/Sheet/native/ActionSheetHeaderBar.native.tsx";
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon.tsx";
import ConjureSharedProjectTypeTagsDefault from "../../share/native/ConjureSharedProjectTypeTags.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const PX_4 = nativeDefault.space.PX_4;
let size = nativeDefault.space.PX_48 - 2 * PX_4;
const createStyles = fn(5398);
let obj2 = {
  coverFrame: { marginHorizontal: -nativeDefault.space.PX_16 },
  cover: {
    width: "100%",
    aspectRatio: 1.7777777777777777,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  },
  handle: { top: 0 },
  content: null,
  contentOverCover: null,
  icon: null,
  nameRow: null,
  name: null,
};
let obj3 = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
obj2.content = { gap: nativeDefault.space.PX_16, marginTop: nativeDefault.space.PX_16 };
let obj4 = { gap: nativeDefault.space.PX_16, marginTop: nativeDefault.space.PX_16 };
obj2.contentOverCover = { marginTop: -nativeDefault.space.PX_24 };
let obj5 = { marginTop: -nativeDefault.space.PX_24 };
obj2.icon = {
  alignSelf: "flex-start",
  borderWidth: PX_4,
  borderColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
let obj6 = {
  alignSelf: "flex-start",
  borderWidth: PX_4,
  borderColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.nameRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.name = { flexShrink: 1 };
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfile.tsx");

export default function ConjureAppProfile(arg0) {
  ({ application, coverURL, hasFullDescription } = arg0);
  ({ onCoverError, onClose, types } = arg0);
  if (hasFullDescription === undefined) {
    hasFullDescription = false;
  }
  ({ originalCreator, actions, footer } = arg0);
  const tmp = closure_7();
  let str2;
  if (application.description != null) {
    str2 = str.trim();
  }
  if (str2 == null) {
    str2 = "";
  }
  let tmp2Result = null;
  if (null != coverURL) {
    const obj = { style: tmp.coverFrame, children: null };
    const obj2 = { source: null, style: null, accessible: false, onError: null };
    const obj3 = { uri: coverURL };
    obj2.source = obj3;
    obj2.style = tmp.cover;
    obj2.onError = onCoverError;
    items = [React4(FastImageDefault, obj2)];
    const obj4 = { variant: "overlay", style: tmp.handle, onPress: onClose };
    items[1] = React4(ActionSheetHeaderBar.ActionSheetHeaderBar, obj4);
    obj.children = items;
    tmp2Result = hasOwnProperty(View, obj);
  }
  const items1 = [tmp2Result, ,];
  const items2 = [tmp.content];
  const obj5 = { style: items2, children: null };
  items2[1] = null != coverURL && tmp.contentOverCover;
  const obj6 = { style: tmp.icon, children: null };
  const obj7 = { application, size, radius: nativeDefault.radii.sm };
  obj6.children = React4(ConjureAppSheetIconDefault, obj7);
  const items3 = [React4(View, obj6), ,];
  const obj8 = { spacing: nativeDefault.space.PX_8, children: null };
  const obj9 = { style: tmp.nameRow, children: null };
  const items4 = [
    React4(Text_Text.Heading, {
      variant: "heading-lg/medium",
      color: "text-strong",
      lineClamp: 1,
      style: tmp.name,
      children: application.name,
    }),
    React4(ConjureSharedProjectTypeTagsDefault, { types }),
  ];
  obj9.children = items4;
  const items5 = [hasOwnProperty(View, obj9), ,];
  let tmp10Result = null;
  if ("" !== str2) {
    const obj11 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: str2 };
    tmp10Result = React4(Text_Text.Text, obj11);
  }
  const obj12 = { children: null };
  items5[1] = tmp10Result;
  items5[2] = originalCreator;
  obj8.children = items5;
  items3[1] = hasOwnProperty(Stack_Stack.Stack, obj8);
  items3[2] = actions;
  obj5.children = items3;
  items1[1] = hasOwnProperty(View, obj5);
  items1[2] = footer;
  obj12.children = items1;
  return hasOwnProperty(View, obj12);
}
