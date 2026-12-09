// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationBenefitsCarousel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import GameOrganizationBenefits from "../../../game_organizations/GameOrganizationBenefits.tsx";
import GameOrganizationBenefitIllustrations from "../../../game_organizations/GameOrganizationBenefitIllustrations.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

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
  const displayNoun = cardWidth.displayNoun;
  _slicedToArray = undefined;
  noop = undefined;
  c6 = undefined;
  c7 = undefined;
  const sum = cardWidth + PX_12;
  dependencyMap = sum;
  const tmp2 = closure_10(cardWidth);
  const tmp3 = _slicedToArray(noop.useState(0), 2);
  _slicedToArray = tmp3[1];
  [tmp5, c4] = noop.useState(false);
  const tmp6 = _slicedToArray(noop.useState(false), 2);
  closure_5 = tmp6[1];
  const tmp4 = _slicedToArray(noop.useState(false), 2);
  const token = cardWidth(5716).useToken(displayNoun(575).colors.BACKGROUND_SURFACE_HIGH);
  let obj = cardWidth(5716);
  const obj2 = displayNoun(671)(token);
  const hexResult = displayNoun(671)(token).alpha(0).hex();
  const alphaResult = displayNoun(671)(token).alpha(0);
  [tmp13, c6] = noop.useState(0);
  const tmp12 = _slicedToArray(noop.useState(0), 2);
  [tmp15, c7] = noop.useState(0);
  const obj3 = { style: tmp2.container, children: null };
  const obj4 = { style: tmp2.carouselContainer, children: null };
  const obj5 = {
    style: tmp2.carousel,
    width: sum,
    pageIndictor: false,
    scrollViewProps: {
      contentContainerStyle: tmp2.carouselContent,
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
  const tmp14 = _slicedToArray(noop.useState(0), 2);
  const prop = cardWidth(12303).GAME_ORGANIZATION_BENEFITS;
  obj5.children = prop.map((key, index) => {
    const obj = { cardWidth, text: null, Illustration: null, isLast: null };
    const intl = util.intl;
    obj.text = intl.formatToPlainString(key.key.message, { displayNoun });
    obj.Illustration = GameOrganizationBenefitIllustrations.GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS[key.key];
    obj.isLast = index === GameOrganizationBenefits.GAME_ORGANIZATION_BENEFITS.length - 1;
    return timestampProducer(BenefitCard, obj, key.key);
  });
  items = [c6(displayNoun(10076), obj5), ,];
  if (tmp18Result) {
    const obj6 = { colors: null, start: null, end: null, style: null, pointerEvents: "none" };
    const items1 = [token, hexResult];
    obj6.colors = items1;
    obj6.start = tmp7(1091).HorizontalGradient.START;
    obj6.end = tmp7(1091).HorizontalGradient.END;
    const items2 = [,];
    ({ edgeFade: arr4[0], leftFade: arr4[1] } = tmp2);
    obj6.style = items2;
    tmp18Result = tmp18(tmp9(5752), obj6);
    const tmp9Result = tmp9(5752);
  }
  items[1] = tmp18Result;
  let tmp18Result3 = tmp15 > tmp13 && !tmp6[0];
  if (tmp18Result3) {
    const obj7 = { colors: null, start: null, end: null, style: null, pointerEvents: "none" };
    const items3 = [hexResult, token];
    obj7.colors = items3;
    obj7.start = tmp7(1091).HorizontalGradient.START;
    obj7.end = tmp7(1091).HorizontalGradient.END;
    const items4 = [,];
    ({ edgeFade: arr6[0], rightFade: arr6[1] } = tmp2);
    obj7.style = items4;
    tmp18Result3 = tmp18(tmp9(5752), obj7);
    const tmp9Result2 = tmp9(5752);
  }
  items[2] = tmp18Result3;
  obj4.children = items;
  const items5 = [c7(closure_5, obj4)];
  let tmp18Result4 = null;
  if (cardWidth(12303).GAME_ORGANIZATION_BENEFITS.length > 1) {
    tmp18Result4 = null;
    if (tmp13 > 0) {
      tmp18Result4 = null;
      if (tmp15 > tmp13) {
        const obj8 = {
          containerStyle: tmp2.pagination,
          numberOfItems: tmp7(12303).GAME_ORGANIZATION_BENEFITS.length,
          currentIndex: tmp3[0],
        };
        tmp18Result4 = tmp18(tmp7(1188).CarouselPagination, obj8);
      }
    }
  }
  items5[1] = tmp18Result4;
  obj3.children = items5;
  return c7(closure_5, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const PX_16 = nativeDefault.space.PX_16;
const PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5204);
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
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationBenefitsCarousel.tsx",
);

export default function GameOrganizationBenefitsCarousel(displayNoun) {
  const width = useWindowDimensionsDefault().width;
  return timestampProducer(
    BenefitsCarousel,
    { cardWidth: Math.min(0.75 * width, 400), displayNoun: displayNoun.displayNoun },
    width,
  );
}
