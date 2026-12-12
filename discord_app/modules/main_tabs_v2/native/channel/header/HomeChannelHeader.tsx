// === Module 14739: HomeChannelHeader ===

// Module 14739 (HomeChannelHeader)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import HomeIcon from "HomeIcon" /* 14740 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let obj = { container: { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 } };
let closure_5 = createStyles.createStyles(obj);
const obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/HomeChannelHeader.tsx");

export default noop.memo(function HomeChannelHeader() {
  const obj = { style: closure_5().container, children: null };
  items = [React3(HomeIcon.HomeIcon, { size: "md", color: "icon-strong" }), ];
  const obj2 = { variant: "heading-lg/semibold", color: "interactive-text-active", children: null };
  const intl = util.intl;
  obj2.children = intl.string(util.t.Ym2Ri6);
  items[1] = React3(Text_Text.Heading, obj2);
  obj.children = items;
  return React4(View, obj);
});