// === Module 18639: DiscoverIntro ===

// Module 18639 (DiscoverIntro)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import _modDef2689 from "module_2689" /* 2689 */;
import Text_Text from "Text/Text" /* 5762 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
let obj2 = { block: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 }, copy: null };
let obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj2.copy = { gap: nativeDefault.space.PX_4 / 2 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverIntro.tsx");

export default function DiscoverIntro() {
  const tmp = closure_6();
  const obj = { style: tmp.block, children: null };
  const obj2 = { style: tmp.copy, children: null };
  const obj3 = { variant: "body-md/semibold", color: "text-strong", children: null };
  const intl = util.intl;
  obj3.children = intl.string(util.t["3S2xmm"]);
  items = [React4(Text_Text.Heading, obj3), ];
  const obj4 = { variant: "body-md/normal", color: "text-default", children: null };
  const intl2 = util.intl;
  obj4.children = intl2.string(_modDef2689.mba5qu);
  items[1] = React4(Text_Text.Text, obj4);
  obj2.children = items;
  obj.children = hasOwnProperty(View, obj2);
  return React4(View, obj);
};