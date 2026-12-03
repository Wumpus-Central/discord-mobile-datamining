// discord_app/modules/waterwheels/interest/native/InterestReviewCards.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1657 from "../../../../../_runtime/metro/01657__.js";
import XSmallIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import GameCoverDefault from "../../native/GameCover.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1657 = _mod1657;

require = fn;
function InterestReviewCard(game) {
  game = game.game;
  ({ index, count, width, deck, onRemove: c1 } = game);
  ({ viewportWidth, scrollX } = game);
  const tmp = closure_10();
  items = [closure_11, deck, viewportWidth, width, PX_24, count, nativeDefault, scrollX, 2, index, 5];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items;
  class InterestReviewCardsTsx1 {
    constructor() {
      if (closure_0) {
        tmp = closure_1;
        num = 0;
        if (0 !== closure_1) {
          tmp2 = closure_2;
          tmp3 = closure_3;
          diff = closure_2 - closure_3;
          tmp5 = closure_4;
          tmp6 = closure_5;
          num2 = 2;
          sum = closure_4 * diff + closure_3 + 2 * closure_5.space.PX_16;
          tmp8 = globalThis;
          _Math = Math;
          _Math2 = Math;
          _Math3 = Math;
          tmp10 = closure_6;
          bound = Math.max(closure_5.space.PX_16, (tmp - sum) / 2 + closure_5.space.PX_16);
          _Math4 = Math;
          value = closure_6.get();
          _Math5 = Math;
          tmp12 = closure_7;
          _Math6 = Math;
          tmp14 = closure_8;
          tmp13 = -closure_7;
          bound1 = Math.max(
            tmp13,
            Math.min(
              closure_7,
              (bound +
                closure_8 * diff +
                closure_2 / 2 -
                Math.max(0, Math.min(value, Math.max(0, sum - tmp))) -
                tmp / 2) /
                diff,
            ),
          );
          obj = { transform: null };
          obj1 = { translateY: null };
          _Math7 = Math;
          obj1.translateY = Math.abs(bound1) * closure_5.space.PX_4;
          items = [,];
          items[0] = obj1;
          obj4 = { rotateZ: null };
          tmp16 = closure_9;
          str = "deg";
          obj4.rotateZ = `${tmp15 * closure_9}deg`;
          items[1] = obj4;
          obj.transform = items;
          return obj;
        }
      }
      return {};
    }
  }
  const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16];
  InterestReviewCardsTsx1.__closure = items1;
  InterestReviewCardsTsx1.__workletHash = 5667801223376;
  InterestReviewCardsTsx1.__initData = tmp6;
  const animatedStyle = _mod1657.useAnimatedStyle(InterestReviewCardsTsx1);
  const items2 = [tmp.card, ,];
  const size = { width, height: width / 0.75, marginRight: null, zIndex: null };
  let num = 0;
  if (deck) {
    num = 0;
    if (index < count - 1) {
      num = -PX_24;
    }
  }
  size.marginRight = num;
  let num3 = 0;
  if (deck) {
    num3 = count - index;
  }
  let obj2 = { style: items2, children: null };
  size.zIndex = num3;
  items2[1] = size;
  items2[2] = animatedStyle;
  const items3 = [
    metroImportDefault(timestampProducer, {
      style: tmp.art,
      children: metroImportDefault(GameCoverDefault, { game, width }),
    }),
  ];
  const obj4 = { style: tmp.remove, children: null };
  const obj5 = {
    size: "sm",
    variant: "secondary-overlay",
    icon: metroImportDefault(XSmallIcon.XSmallIcon, { size: "xs" }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl = util.intl;
  obj5.accessibilityLabel = intl.formatToPlainString(util.t.unLAkl, { gameName: game.name });
  obj5.onPress = function onPress() {
    return _undefined2(_undefined.id);
  };
  obj4.children = metroImportDefault(IconButton.IconButton, obj5);
  items3[1] = metroImportDefault(timestampProducer, obj4);
  obj2.children = items3;
  return React5(_modDef1657.View, obj2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_24 = nativeDefault.space.PX_24;
const createStyles = fn(5154);
let obj2 = {
  row: { gap: nativeDefault.space.PX_8, alignItems: "center" },
  rowInset: null,
  deckRow: null,
  card: null,
  art: null,
  remove: null,
};
let obj3 = { gap: nativeDefault.space.PX_8, alignItems: "center" };
obj2.rowInset = { paddingHorizontal: nativeDefault.space.PX_16 };
let obj4 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.deckRow = { gap: 0, flexGrow: 1, justifyContent: "center", paddingVertical: nativeDefault.space.PX_16 };
obj2.card = { overflow: "visible" };
let obj5 = { gap: 0, flexGrow: 1, justifyContent: "center", paddingVertical: nativeDefault.space.PX_16 };
obj2.art = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md };
const rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
obj2.remove = rect;
let closure_10 = createStyles.createStyles(obj2);
let closure_11 = {
  code: '(function InterestReviewCardsTsx1(){let[deck,viewportWidth,width,DECK_CARD_OVERLAP,count,tokens,scrollX,DECK_MAX_DISTANCE,index,DECK_ROTATION_PER_CARD]=this.__closure;if(!deck||viewportWidth===0){return{};}const cardStep=width-DECK_CARD_OVERLAP;const contentWidth=count*cardStep+DECK_CARD_OVERLAP+2*tokens.space.PX_16;const start=Math.max(tokens.space.PX_16,(viewportWidth-contentWidth)/2+tokens.space.PX_16);const offset=Math.max(0,Math.min(scrollX.get(),Math.max(0,contentWidth-viewportWidth)));const distance=Math.max(-DECK_MAX_DISTANCE,Math.min(DECK_MAX_DISTANCE,(start+index*cardStep+width/2-offset-viewportWidth/2)/cardStep));return{transform:[{translateY:Math.abs(distance)*tokens.space.PX_4},{rotateZ:distance*DECK_ROTATION_PER_CARD+"deg"}]};})',
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewCards.tsx");

export default function InterestReviewCards(games) {
  games = games.games;
  ({ onRemove: importDefault, deck } = games);
  if (deck === undefined) {
    deck = false;
  }
  let flag = games.sheet;
  if (flag === undefined) {
    flag = false;
  }
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  let tmp = closure_10();
  let num = 96;
  if (deck) {
    num = 120;
  }
  if (flag) {
    let BottomSheetScrollView = games(deck[11]).BottomSheetScrollView;
  } else {
    BottomSheetScrollView = c5;
  }
  noop = games(deck[6]).useSharedValue(0);
  const obj = games(deck[6]);
  [c5, c6] = num(noop.useState(0), 2);
  items = [tmp.row, ,];
  let rowInset = !flag;
  if (!flag) {
    rowInset = tmp.rowInset;
  }
  items[1] = rowInset;
  if (deck) {
    deck = tmp.deckRow;
  }
  const tmp4 = num(noop.useState(0), 2);
  items[2] = deck;
  return closure_7(BottomSheetScrollView, {
    horizontal: true,
    showsHorizontalScrollIndicator: false,
    contentContainerStyle: items,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    onContentSizeChange(arg0) {
      let tmp = deck;
      if (deck) {
        tmp = c5 > 0;
      }
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        value = scrollX.get();
        const result = scrollX.set(Math.min(value, Math.max(0, arg0 - c5)));
      }
    },
    onScroll(nativeEvent) {
      return scrollX.set(nativeEvent.nativeEvent.contentOffset.x);
    },
    scrollEventThrottle: 16,
    children: games.map((game, index) =>
      metroImportDefault(
        InterestReviewCard,
        { game, index, count: games.length, width: num, deck, viewportWidth, scrollX, onRemove },
        game.id,
      ),
    ),
  });
}
