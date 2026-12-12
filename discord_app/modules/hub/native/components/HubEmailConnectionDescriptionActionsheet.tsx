// discord_app/modules/hub/native/components/HubEmailConnectionDescriptionActionsheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useMountEffect from "../../../../hooks/useMountEffect.tsx";
import BottomSheetTitleHeader from "../../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import Sheet_BottomSheet from "../../../../design/components/Sheet/native/BottomSheet.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  content: {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_16,
  },
};
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/hub/native/components/HubEmailConnectionDescriptionActionsheet.tsx");

export default function HubEmailConnectionDescriptionActionsheet(onClose) {
  const tmp = closure_5();
  const unmountEffect = useMountEffect.useUnmountEffect(onClose.onClose);
  const obj2 = { header: null, children: null };
  const obj3 = { title: null };
  const intl = util.intl;
  obj3.title = intl.string(util.t["48kg+O"]);
  obj2.header = React3(BottomSheetTitleHeader.BottomSheetTitleHeader, obj3);
  const obj4 = { style: tmp.content, children: null };
  const obj5 = { variant: "body-md/normal", color: "text-default", children: null };
  const intl2 = util.intl;
  obj5.children = intl2.string(util.t.O1k9XX);
  items = [React3(Text_Text.Text, obj5)];
  const obj6 = { variant: "body-md/normal", color: "text-default", children: null };
  const intl3 = util.intl;
  obj6.children = intl3.string(util.t.FV5dvh);
  items[1] = React3(Text_Text.Text, obj6);
  obj4.children = items;
  obj2.children = React4(View, obj4);
  return React3(Sheet_BottomSheet.BottomSheet, obj2);
}
