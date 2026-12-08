// discord_app/modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2684 from "../../Waterwheels.messages.js";
import GameProfileHorizontalScrollViewDefault from "../../../game_profile/native/components/GameProfileHorizontalScrollView.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5189);
let obj2 = {
  header: { alignItems: "center", gap: nativeDefault.space.PX_4 },
  content: null,
  carousel: null,
  cards: null,
  card: null,
  art: null,
  remove: null,
};
let obj3 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.content = { gap: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16 };
let obj4 = { gap: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16 };
obj2.carousel = { marginHorizontal: -nativeDefault.space.PX_16 };
let obj5 = { marginHorizontal: -nativeDefault.space.PX_16 };
obj2.cards = { gap: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.card = { width: 105, height: 140 };
let obj6 = { gap: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.art = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md };
const rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
obj2.remove = rect;
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx");

export default function InterestReviewGamesSheet(onRemove) {
  onRemove = onRemove.onRemove;
  dependencyMap = undefined;
  ({ initialGames, onDismiss } = onRemove);
  const tmp = closure_8();
  importDefault = tmp;
  [arr, c2] = noop.useState(initialGames);
  let obj = { startExpanded: true, onDismiss, dismissAccessibilityLabel: null, children: null };
  let intl = onRemove(1113).intl;
  obj.dismissAccessibilityLabel = intl.string(_modDef2684.e2w2u2);
  let obj2 = { style: tmp.content, children: null };
  const obj3 = { style: tmp.header, children: null };
  let obj4 = { variant: "heading-md/semibold", color: "text-strong", children: null };
  const intl2 = onRemove(1113).intl;
  obj4.children = intl2.string(_modDef2684.FMkmoG);
  items = [closure_6(onRemove(5711).Heading, obj4)];
  let obj5 = { variant: "body-sm/normal", color: "text-muted", children: null };
  const intl3 = onRemove(1113).intl;
  obj5.children = intl3.format(onRemove(1113).t.DbUmqv, { num: arr.length });
  items[1] = closure_6(onRemove(5711).Text, obj5);
  obj3.children = items;
  const items1 = [closure_7(View, obj3)];
  const obj7 = {
    style: tmp.carousel,
    contentContainerStyle: tmp.cards,
    showsHorizontalScrollIndicator: false,
    children: null,
  };
  const obj6 = { num: arr.length };
  const tmp2 = _slicedToArray(noop.useState(initialGames), 2);
  obj7.children = arr.map((game) => {
    const obj = { style: closure_1.card, children: null };
    const obj2 = { style: closure_1.art, children: closure_1_6(closure_1(_undefined[11]), { game, width: 105 }) };
    items = [closure_1_6(View, obj2)];
    const obj4 = { style: closure_1.remove, children: null };
    const obj5 = {
      size: "sm",
      variant: "secondary-overlay",
      icon: closure_1_6(onRemove(_undefined[13]).XSmallIcon, {
        size: "xs",
        color: closure_1(_undefined[5]).colors.ICON_OVERLAY_LIGHT,
      }),
      accessibilityLabel: null,
      onPress: null,
    };
    const intl = onRemove(_undefined[7]).intl;
    obj5.accessibilityLabel = intl.formatToPlainString(onRemove(_undefined[7]).t.unLAkl, { gameName: game.name });
    obj5.onPress = function onPress() {
      const id = game.id;
      c2((arr) => arr.filter((id) => id.id !== id));
      onRemove(id);
    };
    obj4.children = closure_1_6(onRemove(_undefined[12]).IconButton, obj5);
    items[1] = closure_1_6(View, obj4);
    obj.children = items;
    return closure_1_7(View, obj, game.id);
  });
  items1[1] = closure_6(GameProfileHorizontalScrollViewDefault, obj7);
  obj2.children = items1;
  obj.children = closure_7(View, obj2);
  return closure_6(onRemove(7655).ActionSheet, obj);
}
