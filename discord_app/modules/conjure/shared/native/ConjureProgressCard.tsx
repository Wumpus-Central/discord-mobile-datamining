// discord_app/modules/conjure/shared/native/ConjureProgressCard.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import CircleXIcon from "../../../../design/components/Icon/native/redesign/generated/CircleXIcon.tsx";
import ActionSheetContextDefault from "../../../action_sheet/native/ActionSheetContext.tsx";
import CircleCheckIcon from "../../../../design/components/Icon/native/redesign/generated/CircleCheckIcon.tsx";
import ConjureProjectIconDefault from "../../projects/native/ConjureProjectIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  card: { gap: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 },
  header: null,
  heading: null,
  steps: null,
  stepRow: null,
  stepIcon: null,
  pendingDot: null,
  stepText: null,
};
let obj3 = { gap: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 };
obj2.header = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
let obj4 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj2.heading = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj5 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj2.steps = {
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
let obj6 = {
  gap: nativeDefault.space.PX_12,
  padding: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.stepRow = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj2.stepIcon = { width: 20, height: 20, alignItems: "center", justifyContent: "center" };
let size = {
  width: 6,
  height: 6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.TEXT_MUTED,
  opacity: 0.45,
};
obj2.pendingDot = size;
let obj7 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj2.stepText = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureProgressCard.tsx");

export default function ConjureProgressCard(arg0) {
  ({ steps, error } = arg0);
  ({ project, title, subtitle } = arg0);
  const tmp = closure_8();
  _require = tmp;
  const context = noop.useContext(ActionSheetContextDefault);
  let obj = { style: tmp.card, children: null };
  let obj2 = { style: tmp.header, children: null };
  items = [closure_6(ConjureProjectIconDefault, { project, size: "progress" }), ,];
  let obj3 = { style: tmp.heading, children: null };
  let items1 = [
    closure_6(require("Text/Text").Text, {
      variant: "heading-md/semibold",
      color: "text-strong",
      lineClamp: 1,
      children: title,
    }),
    closure_6(require("Text/Text").Text, { variant: "body-sm/normal", color: "text-subtle", children: subtitle }),
  ];
  obj3.children = items1;
  items[1] = closure_7(closure_5, obj3);
  let tmp6Result = null;
  if (null != context) {
    let obj4 = { onPress: context.close };
    tmp6Result = closure_6(tmp7(7877).ActionSheetCloseButton, obj4);
  }
  items[2] = tmp6Result;
  obj2.children = items;
  const items2 = [
    closure_7(closure_5, obj2),
    closure_6(closure_5, {
      style: tmp.steps,
      children: steps.map((status) => {
        const obj = { style: closure_0.stepRow, children: null };
        const obj2 = { style: closure_0.stepIcon, children: null };
        if ("done" === status.status) {
          const obj3 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
          let tmp4Result = timestampProducer(CircleCheckIcon.CircleCheckIcon, obj3);
        } else if ("active" === status.status) {
          tmp4Result = timestampProducer(React4, { size: "small" });
        } else if ("failed" === status.status) {
          const obj4 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
          tmp4Result = timestampProducer(CircleXIcon.CircleXIcon, obj4);
        } else {
          const obj5 = { style: closure_0.pendingDot };
          tmp4Result = timestampProducer(hasOwnProperty, obj5);
        }
        obj2.children = tmp4Result;
        items = [timestampProducer(hasOwnProperty, obj2)];
        const obj6 = { style: closure_0.stepText, children: null };
        let str2 = "body-sm/medium";
        if ("active" === status.status) {
          str2 = "body-sm/semibold";
        }
        const obj7 = { variant: str2, color: null, children: null };
        let str3 = "text-muted";
        if ("pending" !== status.status) {
          let str4 = "text-strong";
          if ("failed" === status.status) {
            str4 = "text-feedback-critical";
          }
          str3 = str4;
        }
        obj7.color = str3;
        obj7.children = status.label;
        const items1 = [timestampProducer(Text_Text.Text, obj7)];
        let tmp4Result2 = null;
        if (null != status.detail) {
          const obj8 = { variant: "body-xs/normal", color: "text-subtle", children: status.detail };
          tmp4Result2 = timestampProducer(Text_Text.Text, obj8);
        }
        items1[1] = tmp4Result2;
        obj6.children = items1;
        items[1] = metroImportDefault(hasOwnProperty, obj6);
        obj.children = items;
        return metroImportDefault(hasOwnProperty, obj, status.id);
      }),
    }),
  ];
  let tmp6Result2 = null;
  if (null != error) {
    let obj6 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: error,
    };
    tmp6Result2 = closure_6(tmp7(5925).Text, obj6);
  }
  items2[2] = tmp6Result2;
  obj.children = items2;
  return closure_7(closure_5, obj);
}
