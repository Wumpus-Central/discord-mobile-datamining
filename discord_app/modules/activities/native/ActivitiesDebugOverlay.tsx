// discord_app/modules/activities/native/ActivitiesDebugOverlay.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useThermalStateDefault from "../../device/useThermalState.tsx";
import ThermalStates from "../../../../discord_common/js/shared/constants/ThermalStates.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsxs: closure_4, jsx: hasOwnProperty } = jsxProd);
const createStyles = fn(5242);
const obj2 = { container: null, row: null };
let rect = { position: "absolute", top: 0, left: 0, backgroundColor: null, paddingRight: 16, paddingBottom: 16 };
const ColorUtils = fn(5239);
rect.backgroundColor = ColorUtils.hexWithOpacity(nativeDefault.unsafe_rawColors.BLACK, 0.7);
obj2.container = rect;
obj2.row = { flexDirection: "row" };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/native/ActivitiesDebugOverlay.tsx");

export default function ActivitiesDebugOverlay() {
  const tmp = closure_6();
  const tmp4 = useThermalStateDefault();
  let str = "text-overlay-light";
  let str2 = "";
  if (ThermalStates.ThermalStates.UNHANDLED !== tmp4) {
    if (ThermalStates.ThermalStates.NOMINAL === tmp4) {
      const intl3 = util.intl;
      str2 = intl3.string(util.t.w403Q0);
      str = "text-feedback-positive";
    } else if (ThermalStates.ThermalStates.FAIR === tmp4) {
      const intl2 = util.intl;
      str2 = intl2.string(util.t.ZNZpLQ);
      str = "text-feedback-warning";
    } else if (ThermalStates.ThermalStates.SERIOUS === tmp4) {
      const intl = util.intl;
      str2 = intl.string(util.t.q6JNEL);
      str = "text-feedback-critical";
    } else if (ThermalStates.ThermalStates.CRITICAL === tmp4) {
      const intl5 = util.intl;
      str2 = intl5.string(util.t.uoznz8);
      str = "text-feedback-critical";
    }
  }
  const rect = useSafeAreaInsetsDefault();
  const obj = { style: null, pointerEvents: "none", children: null };
  items = [tmp.container, { paddingTop: rect.top + 16, paddingLeft: rect.left + 16 }];
  obj.style = items;
  const obj3 = { style: tmp.row, children: null };
  const obj4 = { variant: "body-md/normal", color: "text-overlay-light", children: null };
  const intl4 = util.intl;
  const items1 = [intl4.string(util.t.bguoEH), " "];
  obj4.children = items1;
  const items2 = [
    React4(Text_Text.Text, obj4),
    hasOwnProperty(Text_Text.Text, { variant: "body-md/normal", color: str, children: str2 }),
  ];
  obj3.children = items2;
  obj.children = React4(View, obj3);
  return hasOwnProperty(View, obj);
}
