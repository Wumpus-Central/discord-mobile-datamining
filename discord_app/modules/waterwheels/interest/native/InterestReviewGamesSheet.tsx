// discord_app/modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import InterestReviewCardsDefault from "InterestReviewCards.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5154);
let obj2 = { header: { alignItems: "center", gap: nativeDefault.space.PX_4 }, content: null };
let obj3 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.content = { gap: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx");

export default function InterestReviewGamesSheet(onRemove) {
  onRemove = onRemove.onRemove;
  c1 = undefined;
  ({ initialGames, minSelection, hasUnresolvedSelection, onNext, onDismiss } = onRemove);
  const tmp = closure_8();
  const rect = useSafeAreaInsetsDefault();
  const bound = Math.min(useWindowDimensionsDefault({ ignoreKeyboard: true }).height - rect.top, 320 + rect.bottom);
  [arr, c1] = noop.useState(initialGames);
  const obj = {
    scrollable: true,
    startExpanded: true,
    startHeight: bound,
    maxHeight: bound,
    onDismiss,
    dismissAccessibilityLabel: null,
    children: null,
  };
  const intl = util.intl;
  obj.dismissAccessibilityLabel = intl.string(_modDef2711.e2w2u2);
  const obj2 = { style: tmp.content, children: null };
  const obj3 = { style: tmp.header, children: null };
  const obj4 = { variant: "heading-md/semibold", color: "text-strong", children: null };
  const intl2 = util.intl;
  obj4.children = intl2.string(_modDef2711.FMkmoG);
  items = [timestampProducer(Text_Text.Heading, obj4)];
  const obj5 = { variant: "body-sm/normal", color: "text-muted", children: null };
  const intl3 = util.intl;
  obj5.children = intl3.format(util.t.DbUmqv, { num: arr.length });
  items[1] = timestampProducer(Text_Text.Text, obj5);
  obj3.children = items;
  const items1 = [
    metroImportDefault(View, obj3),
    timestampProducer(InterestReviewCardsDefault, {
      games: arr,
      onRemove: function remove(arg0) {
        closure_0 = arg0;
        _undefined((arr) => arr.filter((id) => id.id !== closure_1_0));
        onRemove(arg0);
      },
      sheet: true,
    }),
  ];
  const obj8 = { text: null, disabled: null, onPress: null, variant: "primary", size: "lg" };
  const intl4 = util.intl;
  obj8.text = intl4.string(util.t.PDTjLN);
  obj8.disabled = arr.length < minSelection || hasUnresolvedSelection;
  obj8.onPress = onNext;
  items1[2] = timestampProducer(components_Button_Button.Button, obj8);
  obj2.children = items1;
  obj.children = metroImportDefault(View, obj2);
  return timestampProducer(ActionSheet.ActionSheet, obj);
}
