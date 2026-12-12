// discord_app/modules/main_tabs_v2/native/channel/header/HomeChannelHeader.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import HomeIcon from "../../../../../design/components/Icon/native/redesign/generated/HomeIcon.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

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
  items = [React3(HomeIcon.HomeIcon, { size: "md", color: "icon-strong" })];
  const obj2 = { variant: "heading-lg/semibold", color: "interactive-text-active", children: null };
  const intl = util.intl;
  obj2.children = intl.string(util.t.Ym2Ri6);
  items[1] = React3(Text_Text.Heading, obj2);
  obj.children = items;
  return React4(View, obj);
});
