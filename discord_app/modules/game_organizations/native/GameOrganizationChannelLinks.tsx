// === Module 21008: GameOrganizationChannelLinks ===

// Module 21008 (GameOrganizationChannelLinks)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef2698 from "module_2698" /* 2698 */;
import Stack_Stack from "Stack/Stack" /* 5845 */;
import Text_Text from "Text/Text" /* 5846 */;
import TextControllerIcon from "TextControllerIcon" /* 6889 */;
import Card from "Card" /* 6944 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5315);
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
      items = [React3(TextControllerIcon.TextControllerIcon, { size: "xs", color: nativeDefault.colors.ICON_SUBTLE }), ];
      if (null != chatName) {
        const obj3 = { variant: "body-sm/normal", color: "text-subtle", style: closure_0.linkText, children: null };
        const intl = util.intl;
        const obj4 = {
          channelName,
          chatName,
          channelHook(children, arg1) {
              return closure_1_3(closure_1_0(5846).Text, { variant: "body-sm/medium", color: "text-strong", children }, arg1);
            },
          chatHook(children, arg1) {
              return closure_1_3(closure_1_0(5846).Text, { variant: "body-sm/medium", color: "text-strong", children }, arg1);
            }
        };
        obj3.children = intl.format(_modDef2698["zw+ian"], obj4);
        let obj5 = obj3;
      } else {
        obj5 = { variant: "body-sm/medium", color: "text-strong", style: closure_0.linkText, children: channelName };
      }
      const obj6 = { children: null };
      items[1] = React3(Text_Text.Text, obj5);
      obj.children = items;
      obj6.children = React4(Stack_Stack.Stack, obj);
      return React3(Card.Card, obj6, id.id);
    })
  });
};