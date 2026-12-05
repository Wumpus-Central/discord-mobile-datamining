// discord_app/modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseStep.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../intl/index.native.tsx";
import _modDef2976 from "../../../GiftingPostPurchase.messages.js";
import utils_openGiftModal from "../../../../native/utils/openGiftModal.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5186);
let closure_10 = createStyles.createStyles((arg0, arg1) => {
  const obj = {
    container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
    content: null,
    sections: null,
    footer: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  obj.content = {
    alignItems: "center",
    gap: nativeDefault.space.PX_30,
    paddingTop: arg0 + nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16 + arg1,
  };
  const obj3 = {
    alignItems: "center",
    gap: nativeDefault.space.PX_30,
    paddingTop: arg0 + nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16 + arg1,
  };
  obj.sections = { alignSelf: "stretch", gap: nativeDefault.space.PX_12 };
  const obj4 = { alignSelf: "stretch", gap: nativeDefault.space.PX_12 };
  obj.footer = {
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16 + arg1,
    paddingHorizontal: nativeDefault.space.PX_16,
  };
  return obj;
});
let closure_11 = { backgroundColor: "transparent", shadowColor: "transparent" };
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseStep.tsx",
);

export default function GiftingPostPurchaseStep(quantity) {
  const giftingPostPurchaseState = navigation(analyticsLocations[7]).useGiftingPostPurchaseState(quantity);
  ({ badgeProgress, claimedRewardSkuIds } = giftingPostPurchaseState);
  let obj = navigation(analyticsLocations[7]);
  const headerHeight = navigation(analyticsLocations[8]).useHeaderHeight();
  const tmp6 = closure_10(headerHeight, onClose(analyticsLocations[9])().bottom);
  const obj2 = navigation(analyticsLocations[8]);
  navigation = navigation(analyticsLocations[10]).useNavigation();
  const obj3 = navigation(analyticsLocations[10]);
  onClose = navigation(analyticsLocations[11]).useNativeGiftContext().onClose;
  const obj4 = navigation(analyticsLocations[11]);
  analyticsLocations = onClose(analyticsLocations[12])(
    onClose(analyticsLocations[13]).GIFTING_POST_PURCHASE_MODAL,
  ).analyticsLocations;
  const tmp8 = onClose(analyticsLocations[12]);
  items = [UserStore];
  const stateFromStores = navigation(analyticsLocations[14]).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj5 = navigation(analyticsLocations[14]);
  [tmp11, _slicedToArray] = noop.useState(navigation(analyticsLocations[15]).GiftingPostPurchaseSectionKey.PROMO);
  const items1 = [navigation];
  const layoutEffect = noop.useLayoutEffect(() => {
    const obj = { title: null, headerTransparent: true, headerStyle: null };
    const intl = util.intl;
    obj.title = intl.formatToPlainString(_modDef2976.qDxWRO, { count: 1 });
    obj.headerStyle = headerStyle;
    navigation.setOptions(obj);
  }, items1);
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    _slicedToArray((arg0) => {
      let tmp = null;
      if (arg0 !== closure_0) {
        tmp = closure_0;
      }
      return tmp;
    });
  }, []);
  const items2 = [onClose, analyticsLocations];
  const callback1 = noop.useCallback(() => {
    onClose();
    utils_openGiftModal.openGiftModal({ analyticsLocations });
  }, items2);
  let tmp18Result4 = null != badgeProgress;
  let tmp18Result3 = claimedRewardSkuIds.length > 0 && null != stateFromStores;
  let tmp17 = tmp18Result4;
  if (tmp18Result4) {
    tmp17 = tmp18Result3;
  }
  const obj6 = { value: analyticsLocations, children: null };
  const obj7 = { style: tmp6.container, children: null };
  const tmp10 = _slicedToArray(
    noop.useState(navigation(analyticsLocations[15]).GiftingPostPurchaseSectionKey.PROMO),
    2,
  );
  const items3 = [
    closure_8(navigation(analyticsLocations[19]).ExpressiveGradient, {
      color: "blue",
      backgroundColor: onClose(analyticsLocations[6]).colors.BACKGROUND_BASE_LOW,
    }),
    ,
  ];
  const obj9 = { contentContainerStyle: tmp6.content, children: null };
  const items4 = [
    closure_8(navigation(analyticsLocations[20]).GiftBoxSpotIllustration, { height: 138, accessible: false }),
  ];
  const obj10 = { style: tmp6.sections, children: null };
  let tmp18Result = null != badgeProgress;
  if (tmp18Result) {
    const obj11 = { badgeProgress, isExpanded: null, onToggle: null, onSendGift: null };
    let tmp24 = null;
    if (tmp17) {
      tmp24 = tmp11 === tmp(tmp2[15]).GiftingPostPurchaseSectionKey.BADGE;
    }
    obj11.isExpanded = tmp24;
    obj11.onToggle = callback;
    obj11.onSendGift = callback1;
    tmp18Result = closure_8(tmp5(tmp2[21]), obj11);
    const tmp5Result = tmp5(tmp2[21]);
  }
  const items5 = [tmp18Result];
  if (tmp18Result3) {
    const obj12 = {
      claimedRewardSkuIds,
      currentUserId: stateFromStores,
      isExpanded: null,
      onToggle: null,
      onUnlock: null,
    };
    let tmp26 = null;
    if (tmp17) {
      tmp26 = tmp11 === tmp(tmp2[15]).GiftingPostPurchaseSectionKey.PROMO;
    }
    obj12.isExpanded = tmp26;
    obj12.onToggle = callback;
    obj12.onUnlock = callback1;
    tmp18Result3 = closure_8(tmp5(tmp2[22]), obj12);
    const tmp5Result2 = tmp5(tmp2[22]);
  }
  items5[1] = tmp18Result3;
  obj10.children = items5;
  items4[1] = closure_9(closure_6, obj10);
  obj9.children = items4;
  items3[1] = closure_9(closure_5, obj9);
  if (tmp18Result4) {
    tmp18Result4 = !tmp17;
  }
  if (tmp18Result4) {
    const obj13 = { style: tmp6.footer, children: null };
    const obj14 = { variant: "primary", grow: true, icon: tmp5(tmp2[24]), text: null, onPress: null };
    let intl = tmp(tmp2[16]).intl;
    obj14.text = intl.string(tmp5(tmp2[17]).pDCIPB);
    obj14.onPress = callback1;
    obj13.children = closure_8(tmp(tmp2[23]).Button, obj14);
    tmp18Result4 = closure_8(closure_6, obj13);
  }
  items3[2] = tmp18Result4;
  obj7.children = items3;
  obj6.children = closure_9(closure_6, obj7);
  return closure_8(navigation(analyticsLocations[12]).AnalyticsLocationProvider, obj6);
}
