// discord_app/modules/conjure/managed_copy/native/ConjureCopyBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import XSmallIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import InlineNotice from "../../../../design/mana/components/InlineNotice/InlineNotice.native.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import ConjureNativeCardSurfaceDefault from "../../shared/native/ConjureNativeCardSurface.tsx";
import RefreshIcon from "../../../../design/components/Icon/native/redesign/generated/RefreshIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5299);
let obj2 = {
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingVertical: nativeDefault.space.PX_6,
    paddingHorizontal: nativeDefault.space.PX_12,
  },
  barWithActions: null,
  icon: null,
  label: null,
  actions: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_12,
};
obj2.barWithActions = { paddingVertical: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_4 };
obj2.icon = { alignSelf: "stretch", alignItems: "center", justifyContent: "center" };
let obj4 = { paddingVertical: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_4 };
obj2.label = {
  flex: 1,
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "baseline",
  columnGap: nativeDefault.space.PX_8,
  rowGap: nativeDefault.space.PX_4,
};
let obj5 = {
  flex: 1,
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "baseline",
  columnGap: nativeDefault.space.PX_8,
  rowGap: nativeDefault.space.PX_4,
};
obj2.actions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(arg0) {
  ({ bar, canSend, onSendPrompt: require } = arg0);
  const tmp = closure_6();
  const intl = util.intl;
  const action = bar.action;
  if ("warning" !== bar.tone) {
    if ("critical" !== bar.tone) {
      const bar2 = tmp.bar;
      if (null != action || null != bar.onDismiss) {
        items = [bar2, tmp.barWithActions];
        let tmp9 = items;
      } else {
        tmp9 = bar2;
      }
      const obj = { style: tmp9, children: null };
      const obj2 = { style: tmp.icon, children: null };
      const tone = bar.tone;
      if ("positive" === tone) {
        const obj3 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
        let tmp10Result = React4(RefreshIcon.RefreshIcon, obj3);
      } else if ("info" === tone) {
        const obj4 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_INFO };
        tmp10Result = React4(RefreshIcon.RefreshIcon, obj4);
      } else {
        const obj5 = { size: "md", color: nativeDefault.colors.ICON_SUBTLE };
        tmp10Result = React4(RefreshIcon.RefreshIcon, obj5);
      }
      obj2.children = tmp10Result;
      const items1 = [React4(View, obj2), ,];
      const obj6 = { style: tmp.label, children: null };
      let str2 = "text-default";
      if ("positive" === bar.tone) {
        str2 = "text-feedback-positive";
      }
      const obj7 = { variant: "body-sm/semibold", color: str2, children: bar.title };
      const items2 = [React4(Text_Text.Text, obj7)];
      let tmp10Result4 = null;
      if (null != bar.subtitle) {
        const obj8 = { variant: "body-sm/normal", color: "text-muted", children: bar.subtitle };
        tmp10Result4 = React4(Text_Text.Text, obj8);
      }
      items2[1] = tmp10Result4;
      obj6.children = items2;
      items1[1] = hasOwnProperty(View, obj6);
      let tmp6Result = null;
      if (null != action || null != bar.onDismiss) {
        const obj9 = { style: tmp.actions, children: null };
        let tmp10Result5 = null;
        if (null != action) {
          const obj11 = { variant: null, size: "sm", text: null, disabled: null, onPress: null };
          ({ emphasis: obj10.variant, label: obj10.text } = action);
          obj11.disabled = !canSend;
          obj11.onPress = function onPress() {
            return require(action.prompt);
          };
          tmp10Result5 = React4(components_Button_Button.Button, obj11);
        }
        const items3 = [tmp10Result5];
        let tmp10Result6 = null;
        if (null != bar.onDismiss) {
          const obj12 = {
            accessibilityLabel: tmp4,
            icon: React4(XSmallIcon.XSmallIcon, { size: "sm" }),
            variant: "tertiary",
            size: "sm",
            onPress: bar.onDismiss,
          };
          tmp10Result6 = React4(IconButton.IconButton, obj12);
        }
        items3[1] = tmp10Result6;
        obj9.children = items3;
        tmp6Result = hasOwnProperty(View, obj9);
      }
      items1[2] = tmp6Result;
      obj.children = items1;
      return hasOwnProperty(ConjureNativeCardSurfaceDefault, obj);
    }
  }
  const obj13 = { type: bar.tone, role: null, message: null, action: null };
  let str3 = "status";
  if ("critical" === bar.tone) {
    str3 = "alert";
  }
  obj13.role = str3;
  obj13.message = bar.title;
  let tmp18;
  if (null != action) {
    if (canSend) {
      const obj25 = {
        text: action.label,
        onPress() {
          return require(action.prompt);
        },
      };
      tmp18 = obj25;
    }
  }
  obj13.action = tmp18;
  return React4(InlineNotice.InlineNotice, obj13);
}
