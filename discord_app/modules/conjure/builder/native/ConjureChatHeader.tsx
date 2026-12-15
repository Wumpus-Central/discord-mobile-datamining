// discord_app/modules/conjure/builder/native/ConjureChatHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import ClientThemesOverrides from "../../../client_themes/native/ClientThemesOverrides.tsx";
import XLargeIcon from "../../../../design/components/Icon/native/redesign/generated/XLargeIcon.tsx";
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5307);
let closure_9 = createStyles.createStyles((paddingTop) => {
  const obj = {
    header: {
      flexDirection: "row",
      alignItems: "center",
      flexShrink: 0,
      gap: nativeDefault.space.PX_8,
      minHeight: paddingTop + PX_48,
      paddingTop,
      paddingHorizontal: nativeDefault.space.PX_12,
    },
    side: { flexDirection: "row" },
    end: { justifyContent: "flex-end" },
    buttons: null,
    title: null,
  };
  const obj2 = {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
    gap: nativeDefault.space.PX_8,
    minHeight: paddingTop + PX_48,
    paddingTop,
    paddingHorizontal: nativeDefault.space.PX_12,
  };
  obj.buttons = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
  obj.title = { flex: 1, alignItems: "center" };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  c0 = undefined;
  ({ title, actions, onClose } = arg0);
  [tmp2, c0] = noop.useState(0);
  const tmp3 = _slicedToArray(noop.useState(0), 2);
  closure_1 = tmp3[1];
  const tmp4 = closure_9(useSafeAreaInsetsDefault().top);
  const bound = Math.max(tmp2, tmp3[0]);
  const tmp = _slicedToArray(noop.useState(0), 2);
  const gradientTop = ClientThemesOverrides.useGradientTop();
  const callback = noop.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.width), []);
  const obj2 = { style: null, children: null };
  items = [tmp4.header, gradientTop];
  obj2.style = items;
  const obj3 = { style: null, children: null };
  const items1 = [tmp4.side, { width: bound }];
  obj3.style = items1;
  const obj4 = { style: tmp4.buttons, onLayout: callback, children: null };
  const callback1 = noop.useCallback((nativeEvent) => closure_1(nativeEvent.nativeEvent.layout.width), []);
  const obj5 = { IconComponent: null, onPress: null, accessibilityLabel: null };
  obj5.IconComponent = XLargeIcon.XLargeIcon;
  obj5.onPress = onClose;
  const intl = util.intl;
  obj5.accessibilityLabel = intl.string(util.t.cpT0Cq);
  obj4.children = timestampProducer(ConjureEditorIconButtonDefault, obj5);
  obj3.children = timestampProducer(View, obj4);
  const items2 = [timestampProducer(View, obj3), timestampProducer(View, { style: tmp4.title, children: title })];
  const obj7 = {
    style: null,
    children: timestampProducer(View, { style: tmp4.buttons, onLayout: callback1, children: actions }),
  };
  const items3 = [, ,];
  ({ side: arr4[0], end: arr4[1] } = tmp4);
  items3[2] = { width: bound };
  obj7.style = items3;
  items2[2] = timestampProducer(View, obj7);
  obj2.children = items2;
  return metroImportDefault(View, obj2);
}
export const CONJURE_EDITOR_HEADER_HEIGHT = PX_48;
