// discord_app/modules/game_organizations/native/GameOrganizationBenefitsCarousel.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../_runtime/metro/00671__.js";
import util from "../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../screen/useWindowDimensions.native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../_runtime/05858_LinearGradient.js";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import CarouselDefault from "../../../components_native/common/Carousel.tsx";
import GameOrganizationBenefits from "../GameOrganizationBenefits.tsx";
import GameOrganizationBenefitIllustrations from "../GameOrganizationBenefitIllustrations.native.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function BenefitCard(isLast) {
  isLast = isLast.isLast;
  ({ text, Illustration } = isLast);
  const tmp = closure_10(isLast.cardWidth);
  items = [tmp.card];
  let cardSpacing = !isLast;
  if (!isLast) {
    cardSpacing = tmp.cardSpacing;
  }
  const obj = { border: "none", radius: 12, style: items, children: null };
  items[1] = cardSpacing;
  const obj2 = { spacing: nativeDefault.space.PX_24, children: null };
  const items1 = [
    timestampProducer(Illustration, { width: "100%", accessible: false }),
    timestampProducer(Text_Text.Text, { variant: "body-sm/medium", color: "text-subtle", children: text }),
  ];
  obj2.children = items1;
  obj.children = metroImportDefault(Stack_Stack.Stack, obj2);
  return timestampProducer(Card.Card, obj);
}
function BenefitsCarousel(cardWidth) {
  cardWidth = cardWidth.cardWidth;
  ({ displayNoun: importDefault, backgroundColor } = cardWidth);
  if (backgroundColor === undefined) {
    backgroundColor = nativeDefault.colors.BACKGROUND_SURFACE_HIGH;
  }
  _slicedToArray = undefined;
  noop = undefined;
  c6 = undefined;
  c7 = undefined;
  const sum = cardWidth + PX_12;
  dependencyMap = sum;
  const tmp4 = closure_10(cardWidth);
  const tmp5 = _slicedToArray(noop.useState(0), 2);
  _slicedToArray = tmp5[1];
  [tmp7, c4] = noop.useState(false);
  const tmp8 = _slicedToArray(noop.useState(false), 2);
  closure_5 = tmp8[1];
  const tmp6 = _slicedToArray(noop.useState(false), 2);
  const token = cardWidth(5822).useToken(backgroundColor);
  let obj = cardWidth(5822);
  const obj2 = _modDef671(token);
  const hexResult = _modDef671(token).alpha(0).hex();
  const alphaResult = _modDef671(token).alpha(0);
  [tmp15, c6] = noop.useState(0);
  const tmp14 = _slicedToArray(noop.useState(0), 2);
  [tmp17, c7] = noop.useState(0);
  const obj3 = { style: tmp4.container, children: null };
  const obj4 = { style: tmp4.carouselContainer, children: null };
  const obj5 = {
    style: tmp4.carousel,
    width: sum,
    pageIndictor: false,
    scrollViewProps: {
      contentContainerStyle: tmp4.carouselContent,
      onLayout(nativeEvent) {
        return _undefined2(nativeEvent.nativeEvent.layout.width);
      },
      onContentSizeChange(arg0) {
        return _undefined3(arg0);
      },
      onScroll: function handleScroll(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        const contentOffset = nativeEvent.contentOffset;
        const diff = nativeEvent.contentSize.width - nativeEvent.layoutMeasurement.width;
        _undefined(contentOffset.x > 1);
        closure_5(contentOffset.x >= diff - 1);
        if (diff > 0) {
          if (contentOffset.x >= diff - 1) {
            let diff1 = GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1;
          }
          const _Math = Math;
          const _Math2 = Math;
          const bound = Math.max(diff1, 0);
          closure_3(Math.min(bound, GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1));
        }
        diff1 = Math.round(contentOffset.x / c2);
      },
      scrollEventThrottle: 16,
      snapToInterval: sum,
      snapToAlignment: "start",
      decelerationRate: "fast",
    },
    children: null,
  };
  const tmp16 = _slicedToArray(noop.useState(0), 2);
  const prop = cardWidth(12509).GAME_ORGANIZATION_BENEFITS;
  obj5.children = prop.map((key, index) => {
    const obj = { cardWidth, text: null, Illustration: null, isLast: null };
    const intl = util.intl;
    obj.text = intl.formatToPlainString(key.key.message, { displayNoun });
    obj.Illustration = GameOrganizationBenefitIllustrations.GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS[key.key];
    obj.isLast = index === GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1;
    return timestampProducer(BenefitCard, obj, key.key);
  });
  items = [c6(CarouselDefault, obj5), ,];
  if (tmp20Result) {
    const obj6 = { colors: null, start: null, end: null, style: null, pointerEvents: "none" };
    const items1 = [token, hexResult];
    obj6.colors = items1;
    obj6.start = tmp9(1091).HorizontalGradient.START;
    obj6.end = tmp9(1091).HorizontalGradient.END;
    const items2 = [,];
    ({ edgeFade: arr4[0], leftFade: arr4[1] } = tmp4);
    obj6.style = items2;
    tmp20Result = tmp20(LinearGradientDefault, obj6);
    const tmp12Result = LinearGradientDefault;
  }
  items[1] = tmp20Result;
  let tmp20Result3 = tmp17 > tmp15 && !tmp8[0];
  if (tmp20Result3) {
    const obj7 = { colors: null, start: null, end: null, style: null, pointerEvents: "none" };
    const items3 = [hexResult, token];
    obj7.colors = items3;
    obj7.start = tmp9(1091).HorizontalGradient.START;
    obj7.end = tmp9(1091).HorizontalGradient.END;
    const items4 = [,];
    ({ edgeFade: arr6[0], rightFade: arr6[1] } = tmp4);
    obj7.style = items4;
    tmp20Result3 = tmp20(LinearGradientDefault, obj7);
    const tmp12Result2 = LinearGradientDefault;
  }
  items[2] = tmp20Result3;
  obj4.children = items;
  const items5 = [c7(closure_5, obj4)];
  let tmp20Result4 = null;
  if (cardWidth(12509).GAME_ORGANIZATION_BENEFITS.length > 1) {
    tmp20Result4 = null;
    if (tmp15 > 0) {
      tmp20Result4 = null;
      if (tmp17 > tmp15) {
        const obj8 = {
          containerStyle: tmp4.pagination,
          numberOfItems: tmp9(12509).GAME_ORGANIZATION_BENEFITS.length,
          currentIndex: tmp5[0],
        };
        tmp20Result4 = tmp20(tmp9(1189).CarouselPagination, obj8);
      }
    }
  }
  items5[1] = tmp20Result4;
  obj3.children = items5;
  return c7(closure_5, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const PX_16 = nativeDefault.space.PX_16;
const PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5310);
let closure_10 = createStyles.createStyles((width) => {
  const obj = {
    container: { paddingBottom: nativeDefault.space.PX_24 },
    carouselContainer: { marginHorizontal: -PX_16 },
    edgeFade: null,
    leftFade: null,
    rightFade: null,
    carousel: null,
    carouselContent: null,
    card: null,
    cardSpacing: null,
    pagination: null,
  };
  const rect = { position: "absolute", top: 0, bottom: 0, width: nativeDefault.space.PX_40 };
  obj.edgeFade = rect;
  obj.leftFade = { left: 0 };
  obj.rightFade = { right: 0 };
  obj.carousel = { alignItems: "stretch" };
  obj.carouselContent = { paddingHorizontal: PX_16 };
  const obj2 = { paddingBottom: nativeDefault.space.PX_24 };
  const obj3 = { marginHorizontal: -PX_16 };
  obj.card = { padding: nativeDefault.space.PX_16, width, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
  obj.cardSpacing = { marginRight: PX_12 };
  obj.pagination = { paddingBottom: 0 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationBenefitsCarousel.tsx");

export default function GameOrganizationBenefitsCarousel(arg0) {
  ({ displayNoun, backgroundColor } = arg0);
  const width = useWindowDimensionsDefault().width;
  return timestampProducer(
    BenefitsCarousel,
    { cardWidth: Math.min(0.75 * width, 400), displayNoun, backgroundColor },
    width,
  );
}
