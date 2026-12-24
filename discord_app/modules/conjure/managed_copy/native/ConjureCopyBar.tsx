// discord_app/modules/conjure/managed_copy/native/ConjureCopyBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import InlineNotice from "../../../../design/mana/components/InlineNotice/InlineNotice.native.tsx";
import ConjureNativeCardSurfaceDefault from "../../shared/native/ConjureNativeCardSurface.tsx";
import RefreshIcon from "../../../../design/components/Icon/native/redesign/generated/RefreshIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingVertical: nativeDefault.space.PX_6,
    paddingHorizontal: nativeDefault.space.PX_12,
  },
  icon: { alignSelf: "stretch", alignItems: "center", justifyContent: "center" },
  label: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_12,
};
obj2.label = {
  flex: 1,
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "baseline",
  columnGap: nativeDefault.space.PX_8,
  rowGap: nativeDefault.space.PX_4,
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(canSend) {
  ({ bar, onSendPrompt: require } = canSend);
  const tmp = closure_6();
  const action = bar.action;
  if ("warning" !== bar.tone) {
    if ("critical" !== bar.tone) {
      const obj2 = { style: tmp.bar, children: null };
      const obj3 = { style: tmp.icon, children: null };
      if ("positive" === bar.tone) {
        let ICON_SUBTLE = nativeDefault.colors.ICON_FEEDBACK_POSITIVE;
      } else {
        ICON_SUBTLE = nativeDefault.colors.ICON_SUBTLE;
      }
      const obj = { size: "md", color: ICON_SUBTLE };
      obj3.children = React4(RefreshIcon.RefreshIcon, obj);
      items = [React4(View, obj3)];
      const obj4 = { style: tmp.label, children: null };
      let str = "text-default";
      if ("positive" === bar.tone) {
        str = "text-feedback-positive";
      }
      const obj5 = { variant: "body-sm/semibold", color: str, children: bar.title };
      const items1 = [React4(Text_Text.Text, obj5)];
      let tmp10Result = null;
      if (null != bar.subtitle) {
        const obj6 = { variant: "body-sm/normal", color: "text-muted", children: bar.subtitle };
        tmp10Result = React4(Text_Text.Text, obj6);
      }
      items1[1] = tmp10Result;
      obj4.children = items1;
      items[1] = hasOwnProperty(View, obj4);
      obj2.children = items;
      let tmp4Result = hasOwnProperty(ConjureNativeCardSurfaceDefault, obj2);
    }
    return tmp4Result;
  }
  const obj7 = { type: bar.tone, role: null, message: null, action: null };
  let str2 = "status";
  if ("critical" === bar.tone) {
    str2 = "alert";
  }
  obj7.role = str2;
  obj7.message = bar.title;
  let tmp5;
  if (null != action) {
    if (canSend.canSend) {
      const obj8 = {
        text: action.label,
        onPress() {
          return require(action.prompt);
        },
      };
      tmp5 = obj8;
    }
  }
  obj7.action = tmp5;
  tmp4Result = React4(InlineNotice.InlineNotice, obj7);
}
