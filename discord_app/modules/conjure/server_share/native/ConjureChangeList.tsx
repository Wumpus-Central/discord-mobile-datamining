// discord_app/modules/conjure/server_share/native/ConjureChangeList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let obj = {
  bots: fn(12125).RobotIcon,
  channels: fn(6830).AppsIcon,
  test_app: fn(17742).BeakerIcon,
  profile_widget: fn(8079).IdCardIcon,
  overlay: fn(7919).GameControllerIcon,
  automod: fn(10873).ShieldIcon,
  collaboration: fn(6813).GroupIcon,
  only_you: fn(12418).UserIcon,
  location: fn(10875).MagicWandIcon,
  server: fn(10791).ServerIcon,
  settings: fn(10742).SettingsIcon,
};
const createStyles = fn(5242);
let obj3 = {
  box: {
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  rowText: { flex: 1 },
};
let closure_7 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/ConjureChangeList.tsx");

export default function ConjureChangeList(rows) {
  rows = rows.rows;
  const tmp = closure_7();
  _require = tmp;
  obj = { spacing: 8, children: null };
  const obj2 = { variant: "body-md/semibold", color: "text-strong", children: null };
  const intl = require("util").intl;
  obj2.children = intl.string(_modDef4381["kG/2e8"]);
  items = [closure_4(require("Text/Text").Text, obj2)];
  const obj3 = {
    style: tmp.box,
    children: closure_4(require("Stack/Stack").Stack, {
      spacing: 8,
      children: rows.map((children) => {
        obj = { direction: "horizontal", spacing: 8, align: "flex-start", children: null };
        items = [
          React4(obj[children.key], { size: "sm", color: "text-subtle" }),
          React4(Text_Text.Text, {
            variant: "body-sm/medium",
            color: "text-subtle",
            style: rowText.rowText,
            children: children.text,
          }),
        ];
        obj.children = items;
        return hasOwnProperty(Stack_Stack.Stack, obj, children.key);
      }),
    }),
  };
  items[1] = closure_4(View, obj3);
  obj.children = items;
  return closure_5(require("Stack/Stack").Stack, obj);
}
