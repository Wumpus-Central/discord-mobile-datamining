// discord_app/modules/conjure/preview_add_bot_prompt/native/ConjurePreviewAddBotBanner.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4353 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import XSmallIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import ConjureNativeCardSurfaceDefault from "../../shared/native/ConjureNativeCardSurface.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5151);
let obj2 = {
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingVertical: nativeDefault.space.PX_4,
    paddingRight: nativeDefault.space.PX_4,
  },
  label: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  paddingRight: nativeDefault.space.PX_4,
};
obj2.label = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/preview_add_bot_prompt/native/ConjurePreviewAddBotBanner.tsx",
);

export default function ConjurePreviewAddBotBanner(arg0) {
  ({ reason, loading } = arg0);
  ({ onAddBot, onDismiss } = arg0);
  const tmp = closure_6();
  const obj = { style: tmp.banner, children: null };
  const obj2 = { style: tmp.label, children: null };
  const obj3 = { variant: "body-sm/semibold", color: "text-default", children: null };
  const intl = util.intl;
  obj3.children = intl.string(_modDef4353.sRzJdk);
  items = [React4(Text_Text.Text, obj3)];
  let tmp7Result = "" !== reason;
  if (tmp7Result) {
    const obj4 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const intl2 = util.intl;
    const obj5 = { reason };
    obj4.children = intl2.formatToPlainString(_modDef4353.cbU1iq, obj5);
    tmp7Result = React4(Text_Text.Text, obj4);
  }
  items[1] = tmp7Result;
  obj2.children = items;
  const items1 = [hasOwnProperty(View, obj2), ,];
  const obj6 = { variant: "primary", size: "sm", text: null, onPress: null, loading: null };
  const intl3 = util.intl;
  obj6.text = intl3.string(_modDef4353.RGeB11);
  obj6.onPress = onAddBot;
  obj6.loading = loading;
  items1[1] = React4(components_Button_Button.Button, obj6);
  const obj7 = {
    variant: "tertiary",
    size: "sm",
    icon: React4(XSmallIcon.XSmallIcon, { size: "sm" }),
    onPress: onDismiss,
    disabled: loading,
    accessibilityLabel: null,
  };
  const intl4 = util.intl;
  obj7.accessibilityLabel = intl4.string(_modDef4353.fTN8Xq);
  items1[2] = React4(IconButton.IconButton, obj7);
  obj.children = items1;
  return hasOwnProperty(ConjureNativeCardSurfaceDefault, obj);
}
