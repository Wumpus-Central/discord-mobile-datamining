// discord_app/modules/conjure/managed_copy/native/ConjureCopyBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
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
  label: { flex: 1, flexDirection: "column", alignItems: "flex-start" },
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(arg0) {
  ({ bar, canSend, onSendPrompt: require } = arg0);
  const tmp = closure_6();
  const action = bar.action;
  if ("warning" !== bar.tone) {
    if ("critical" !== bar.tone) {
      const obj2 = { style: tmp.bar, children: null };
      const obj3 = { style: tmp.icon, children: null };
      const obj4 = { size: "md", color: nativeDefault.colors.ICON_SUBTLE };
      obj3.children = React4(RefreshIcon.RefreshIcon, obj4);
      items = [React4(View, obj3), ,];
      const obj5 = { style: tmp.label, children: null };
      const obj6 = { variant: "body-sm/semibold", color: "text-default", children: bar.title };
      const items1 = [React4(Text_Text.Text, obj6)];
      let tmp11Result = null;
      if (null != bar.subtitle) {
        const obj = { variant: "body-xs/normal", color: "text-muted", children: bar.subtitle };
        tmp11Result = React4(Text_Text.Text, obj);
      }
      items1[1] = tmp11Result;
      obj5.children = items1;
      items[1] = hasOwnProperty(View, obj5);
      let tmp11Result2 = null;
      if (null != bar.onCheckNow) {
        const obj7 = { size: "sm", variant: "secondary", text: null, loading: null, disabled: null, onPress: null };
        const intl = util.intl;
        obj7.text = intl.string(_modDef4499.LcB5xx);
        obj7.loading = bar.checking;
        let checking = !canSend;
        if (canSend) {
          checking = bar.checking;
        }
        obj7.disabled = checking;
        obj7.onPress = bar.onCheckNow;
        tmp11Result2 = React4(components_Button_Button.Button, obj7);
      }
      items[2] = tmp11Result2;
      obj2.children = items;
      let tmp5Result = hasOwnProperty(ConjureNativeCardSurfaceDefault, obj2);
    }
    return tmp5Result;
  }
  const obj8 = { type: bar.tone, role: null, message: null, action: null };
  let str = "status";
  if ("critical" === bar.tone) {
    str = "alert";
  }
  obj8.role = str;
  obj8.message = bar.title;
  let tmp6;
  if (null != action) {
    if (canSend) {
      const obj9 = {
        text: action.label,
        onPress() {
          return require(action.prompt);
        },
      };
      tmp6 = obj9;
    }
  }
  obj8.action = tmp6;
  tmp5Result = React4(InlineNotice.InlineNotice, obj8);
}
