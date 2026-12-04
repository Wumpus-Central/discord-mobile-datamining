// discord_app/modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseStep.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../intl/index.native.tsx";
import _modDef3006 from "../../../GiftingPostPurchase.messages.js";
import utils_openGiftModal from "../../../../native/utils/openGiftModal.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5218);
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

export default function GiftingPostPurchaseStep(state) {
  ({ badgeProgress, claimedRewardSkuIds } = state.state);
  let navigation;
  let onClose;
  let analyticsLocations;
  _slicedToArray = undefined;
  const headerHeight = navigation(analyticsLocations[7]).useHeaderHeight();
  const tmp5 = closure_10(headerHeight, onClose(analyticsLocations[8])().bottom);
  let obj = navigation(analyticsLocations[7]);
  navigation = navigation(analyticsLocations[9]).useNavigation();
  const obj2 = navigation(analyticsLocations[9]);
  onClose = navigation(analyticsLocations[10]).useNativeGiftContext().onClose;
  const obj3 = navigation(analyticsLocations[10]);
  analyticsLocations = onClose(analyticsLocations[11])(
    onClose(analyticsLocations[12]).GIFTING_POST_PURCHASE_MODAL,
  ).analyticsLocations;
  const tmp7 = onClose(analyticsLocations[11]);
  items = [UserStore];
  const stateFromStores = navigation(analyticsLocations[13]).useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj4 = navigation(analyticsLocations[13]);
  [tmp10, c3] = noop.useState(navigation(analyticsLocations[14]).GiftingPostPurchaseSectionKey.PROMO);
  const items1 = [navigation];
  const layoutEffect = noop.useLayoutEffect(() => {
    const obj = { title: null, headerTransparent: true, headerStyle: null };
    const intl = util.intl;
    obj.title = intl.formatToPlainString(_modDef3006.qDxWRO, { count: 1 });
    obj.headerStyle = headerStyle;
    navigation.setOptions(obj);
  }, items1);
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    _undefined((arg0) => {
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
  let tmp17Result4 = null != badgeProgress;
  let tmp17Result3 = claimedRewardSkuIds.length > 0 && null != stateFromStores;
  let tmp16 = tmp17Result4;
  if (tmp17Result4) {
    tmp16 = tmp17Result3;
  }
  const obj5 = { value: analyticsLocations, children: null };
  const obj6 = { style: tmp5.container, children: null };
  const tmp9 = _slicedToArray(noop.useState(navigation(analyticsLocations[14]).GiftingPostPurchaseSectionKey.PROMO), 2);
  const items3 = [
    closure_8(navigation(analyticsLocations[18]).ExpressiveGradient, {
      color: "blue",
      backgroundColor: onClose(analyticsLocations[6]).colors.BACKGROUND_BASE_LOW,
    }),
    ,
  ];
  const obj8 = { contentContainerStyle: tmp5.content, children: null };
  const items4 = [
    closure_8(navigation(analyticsLocations[19]).GiftBoxSpotIllustration, { height: 138, accessible: false }),
  ];
  const obj9 = { style: tmp5.sections, children: null };
  let tmp17Result = null != badgeProgress;
  if (tmp17Result) {
    const obj10 = { badgeProgress, isExpanded: null, onToggle: null, onSendGift: null };
    let tmp23 = null;
    if (tmp16) {
      tmp23 = tmp10 === tmp(tmp2[14]).GiftingPostPurchaseSectionKey.BADGE;
    }
    obj10.isExpanded = tmp23;
    obj10.onToggle = callback;
    obj10.onSendGift = callback1;
    tmp17Result = closure_8(tmp4(tmp2[20]), obj10);
    const tmp4Result = tmp4(tmp2[20]);
  }
  const items5 = [tmp17Result];
  if (tmp17Result3) {
    const obj11 = {
      claimedRewardSkuIds,
      currentUserId: stateFromStores,
      isExpanded: null,
      onToggle: null,
      onUnlock: null,
    };
    let tmp25 = null;
    if (tmp16) {
      tmp25 = tmp10 === tmp(tmp2[14]).GiftingPostPurchaseSectionKey.PROMO;
    }
    obj11.isExpanded = tmp25;
    obj11.onToggle = callback;
    obj11.onUnlock = callback1;
    tmp17Result3 = closure_8(tmp4(tmp2[21]), obj11);
    const tmp4Result2 = tmp4(tmp2[21]);
  }
  items5[1] = tmp17Result3;
  obj9.children = items5;
  items4[1] = closure_9(closure_6, obj9);
  obj8.children = items4;
  items3[1] = closure_9(closure_5, obj8);
  if (tmp17Result4) {
    tmp17Result4 = !tmp16;
  }
  if (tmp17Result4) {
    const obj12 = { style: tmp5.footer, children: null };
    const obj13 = { variant: "primary", grow: true, icon: tmp4(tmp2[23]), text: null, onPress: null };
    let intl = tmp(tmp2[15]).intl;
    obj13.text = intl.string(tmp4(tmp2[16]).pDCIPB);
    obj13.onPress = callback1;
    obj12.children = closure_8(tmp(tmp2[22]).Button, obj13);
    tmp17Result4 = closure_8(closure_6, obj12);
  }
  items3[2] = tmp17Result4;
  obj6.children = items3;
  obj5.children = closure_9(closure_6, obj6);
  return closure_8(navigation(analyticsLocations[11]).AnalyticsLocationProvider, obj5);
}
