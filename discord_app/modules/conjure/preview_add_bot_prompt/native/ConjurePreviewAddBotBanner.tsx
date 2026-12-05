// discord_app/modules/conjure/preview_add_bot_prompt/native/ConjurePreviewAddBotBanner.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4338 from "../../intl/ConjureUntranslated.messages.js";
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
const createStyles = fn(5186);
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

export default function ConjurePreviewAddBotBanner(loading) {
  ({ reason, permissions } = loading);
  if (permissions === undefined) {
    permissions = [];
  }
  loading = loading.loading;
  ({ onAddBot, onDismiss } = loading);
  const tmp = closure_6();
  const obj = { style: tmp.banner, children: null };
  const obj2 = { style: tmp.label, children: null };
  const intl = util.intl;
  const tmp10 = _modDef4338;
  const tmp6 = ConjureNativeCardSurfaceDefault;
  items = [
    React4(Text_Text.Text, {
      variant: "body-sm/semibold",
      color: "text-default",
      children: intl.string(permissions.length > 0 ? tmp10.cSQsHm : tmp10.sRzJdk),
    }),
    ,
  ];
  if ("" === reason) {
    items[1] = tmp11;
    let tmp8Result = tmp2;
    if (tmp2) {
      const obj4 = { variant: "body-sm/medium", color: "text-default", children: permissions.join(", ") };
      tmp8Result = React4(Text_Text.Text, obj4);
    }
    items[2] = tmp8Result;
    obj2.children = items;
    const items1 = [hasOwnProperty(View, obj2), ,];
    const intl3 = util.intl;
    const tmp4Result = _modDef4338;
    const obj5 = {
      variant: "primary",
      size: "sm",
      text: intl3.string(tmp2 ? tmp4Result.MPmoqj : tmp4Result.RGeB11),
      onPress: onAddBot,
      loading,
    };
    items1[1] = React4(components_Button_Button.Button, obj5);
    const obj6 = {
      variant: "tertiary",
      size: "sm",
      icon: React4(XSmallIcon.XSmallIcon, { size: "sm" }),
      onPress: onDismiss,
      disabled: loading,
      accessibilityLabel: null,
    };
    const intl4 = util.intl;
    obj6.accessibilityLabel = intl4.string(_modDef4338.fTN8Xq);
    items1[2] = React4(IconButton.IconButton, obj6);
    obj.children = items1;
    return hasOwnProperty(tmp6, obj);
  } else {
    const intl2 = util.intl;
    const tmp4Result2 = { variant: "body-sm/normal", color: "text-muted", children: null };
    const obj7 = { reason };
    tmp4Result2.children = intl2.formatToPlainString(tmp2 ? tmp4Result2["y++jD4"] : tmp4Result2.cbU1iq, obj7);
    React4(Text_Text.Text, tmp4Result2);
    const tmp12 = tmp2 ? tmp4Result2["y++jD4"] : tmp4Result2.cbU1iq;
  }
  const obj3 = {
    variant: "body-sm/semibold",
    color: "text-default",
    children: intl.string(permissions.length > 0 ? tmp10.cSQsHm : tmp10.sRzJdk),
  };
}
