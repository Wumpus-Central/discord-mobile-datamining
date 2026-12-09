// discord_app/modules/quests/native/BountiesModal/BountiesScrollRecapFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import OrbsIcon from "../../../../design/components/Icon/native/redesign/generated/OrbsIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5204);
let closure_6 = createStyles.createStyles(() => {
  const obj = {
    container: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4 },
    orbRow: null,
    orbAmount: null,
  };
  const obj2 = { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4 };
  obj.orbRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  const obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  let num = 0;
  if (obj4.isIOS()) {
    num = 6;
  }
  obj.orbAmount = { marginTop: num };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/BountiesModal/BountiesScrollRecapFooter.tsx");

export function BountiesScrollRecapFooter(orbAmount) {
  orbAmount = orbAmount.orbAmount;
  const tmp = closure_6();
  const intl = util.intl;
  const stringResult = intl.string(util.t.CzRXoC);
  const obj = {
    style: tmp.container,
    pointerEvents: "none",
    accessible: true,
    accessibilityRole: "text",
    accessibilityLabel: "" + stringResult + ", +" + orbAmount,
    children: null,
  };
  items = [
    React4(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-brand",
      accessible: false,
      children: stringResult,
    }),
  ];
  const obj2 = {
    style: tmp.orbRow,
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items1 = [
    React4(OrbsIcon.OrbsIcon, { size: "sm", color: "icon-strong", accessible: false }),
    React4(Text_Text.Text, {
      variant: "display-sm",
      color: "text-strong",
      accessible: false,
      style: tmp.orbAmount,
      children: "+" + orbAmount,
    }),
  ];
  obj2.children = items1;
  items[1] = hasOwnProperty(View, obj2);
  obj.children = items;
  return hasOwnProperty(View, obj);
}
