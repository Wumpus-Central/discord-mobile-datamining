// discord_app/modules/game_organizations/native/GameOrganizationChannelLinks.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2706 from "../GameOrganizations.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import TextControllerIcon from "../../../design/components/Icon/native/redesign/generated/TextControllerIcon.tsx";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5327);
let closure_5 = createStyles.createStyles({ linkText: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationChannelLinks.tsx");

export default function GameOrganizationChannelLinks(links) {
  links = links.links;
  _require = closure_5();
  return closure_3(require("Stack/Stack").Stack, {
    spacing: nativeDefault.space.PX_8,
    children: links.map((id) => {
      ({ channelName, chatName } = id);
      const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: null };
      items = [React3(TextControllerIcon.TextControllerIcon, { size: "xs", color: nativeDefault.colors.ICON_SUBTLE })];
      if (null != chatName) {
        const obj3 = { variant: "body-sm/normal", color: "text-subtle", style: closure_0.linkText, children: null };
        const intl = util.intl;
        const obj4 = {
          channelName,
          chatName,
          channelHook(children, arg1) {
            return closure_1_3(
              closure_1_0(5855).Text,
              { variant: "body-sm/medium", color: "text-strong", children },
              arg1,
            );
          },
          chatHook(children, arg1) {
            return closure_1_3(
              closure_1_0(5855).Text,
              { variant: "body-sm/medium", color: "text-strong", children },
              arg1,
            );
          },
        };
        obj3.children = intl.format(_modDef2706["zw+ian"], obj4);
        let obj5 = obj3;
      } else {
        obj5 = { variant: "body-sm/medium", color: "text-strong", style: closure_0.linkText, children: channelName };
      }
      const obj6 = { children: null };
      items[1] = React3(Text_Text.Text, obj5);
      obj.children = items;
      obj6.children = React4(Stack_Stack.Stack, obj);
      return React3(Card.Card, obj6, id.id);
    }),
  });
}
