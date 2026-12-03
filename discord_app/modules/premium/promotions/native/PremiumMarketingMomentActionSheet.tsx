// discord_app/modules/premium/promotions/native/PremiumMarketingMomentActionSheet.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import PremiumMarketingButtonActions from "../../premium_marketing/native/PremiumMarketingButtonActions.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

require = fn;
function PremiumMarketingMomentActionSheetContent(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  const bottomSheetData = markAsDismissed.bottomSheetData;
  ({ copy, promotionId } = markAsDismissed);
  let helpArticleLink;
  ({ componentId, componentType } = markAsDismissed);
  const tmp = closure_10();
  items = [helpArticleLink];
  const stateFromStores = markAsDismissed(promotionId[9]).useStateFromStores(
    items,
    () => helpArticleLink.useReducedMotion,
  );
  const analyticsLocations = bottomSheetData(promotionId[10])().analyticsLocations;
  const items1 = [markAsDismissed, promotionId];
  const callback = analyticsLocations.useCallback((arg0) => {
    markAsDismissed(arg0);
    DispatcherDefault.dispatch({ type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED", promotionId });
  }, items1);
  let button = bottomSheetData.button;
  let buttonAction;
  if (button != null) {
    buttonAction = button.buttonAction;
  }
  const items2 = [buttonAction, , , , ,];
  let button2 = bottomSheetData.button;
  value = undefined;
  if (button2 != null) {
    if (button2.navigableStorefrontApplicationId != null) {
      value = iter.value;
    }
  }
  items2[1] = value;
  let button3 = bottomSheetData.button;
  let value2;
  if (button3 != null) {
    if (button3.shopCollectionId != null) {
      value2 = iter2.value;
    }
  }
  items2[2] = value2;
  let button4 = bottomSheetData.button;
  let giftModalDestination;
  if (button4 != null) {
    giftModalDestination = button4.giftModalDestination;
  }
  items2[3] = giftModalDestination;
  items2[4] = callback;
  items2[5] = analyticsLocations;
  const items3 = [callback];
  const callback1 = analyticsLocations.useCallback(() => {
    callback(ContentDismissActionType.PRIMARY);
    const button = bottomSheetData.button;
    let buttonAction;
    if (button != null) {
      buttonAction = button.buttonAction;
    }
    const obj2 = {
      buttonAction,
      applicationId: null,
      shopCollectionId: null,
      giftModalDestination: null,
      analyticsLocations: null,
      analyticsPage: null,
    };
    const button2 = bottomSheetData.button;
    value = undefined;
    if (button2 != null) {
      if (button2.navigableStorefrontApplicationId != null) {
        value = iter.value;
      }
    }
    obj2.applicationId = value;
    const button3 = bottomSheetData.button;
    let value2;
    if (button3 != null) {
      if (button3.shopCollectionId != null) {
        value2 = iter2.value;
      }
    }
    obj2.shopCollectionId = value2;
    const button4 = bottomSheetData.button;
    let giftModalDestination;
    if (button4 != null) {
      giftModalDestination = button4.giftModalDestination;
    }
    obj2.giftModalDestination = giftModalDestination;
    obj2.analyticsLocations = analyticsLocations;
    obj2.analyticsPage = AnalyticsPages.PREMIUM_MARKETING_MOMENT_ACTION_SHEET;
    PremiumMarketingButtonActions.getButtonActionHandler(obj2)();
  }, items2);
  const callback2 = analyticsLocations.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items3);
  const obj3 = { type: null, name: null, properties: null };
  let obj = markAsDismissed(promotionId[9]);
  obj3.type = markAsDismissed(promotionId[14]).ImpressionTypes.HALFSHEET;
  obj3.name = markAsDismissed(promotionId[14]).ImpressionNames.PREMIUM_MARKETING_COMPONENT;
  obj3.properties = {
    component_type: componentType,
    component_id: componentId,
    dismissible_content: bottomSheetData.dismissibleContent,
    promotion_id: promotionId,
  };
  bottomSheetData(promotionId[13])(obj3);
  helpArticleLink = copy.helpArticleLink;
  const obj4 = { onDismiss: callback2, children: null };
  const obj5 = { style: tmp.container, children: null };
  const tmp5Result = bottomSheetData(promotionId[13]);
  if (tmp2Result.getFile(obj6).isVideo) {
    const size = { src: null, style: null, muted: true, height: 188, width: 335, paused: null, resizeMode: "contain" };
    ({ assetUrl: obj11.videoURI, assetUrl: obj11.uri } = bottomSheetData);
    size.src = { videoURI: null, uri: null };
    size.style = tmp.video;
    size.paused = stateFromStores;
    let tmp15Result = closure_8(tmp5(promotionId[17]), size);
    const obj7 = { videoURI: null, uri: null };
  } else {
    const obj8 = { source: null, style: null, resizeMode: "contain" };
    const obj9 = { uri: bottomSheetData.assetUrl };
    obj8.source = obj9;
    obj8.style = tmp.image;
    tmp15Result = closure_8(tmp5(promotionId[18]), obj8);
  }
  const items4 = [
    tmp15Result,
    closure_8(markAsDismissed(promotionId[19]).Text, {
      style: tmp.header,
      color: "mobile-text-heading-primary",
      variant: "heading-lg/semibold",
      children: copy.header,
    }),
    ,
  ];
  const obj12 = { style: tmp.body, color: "text-default", variant: "body-sm/normal", children: null };
  const items5 = [copy.body, " "];
  let tmp15Result2 = null != helpArticleLink;
  if (tmp15Result2) {
    const obj13 = {
      color: "text-link",
      variant: "body-sm/normal",
      accessibilityRole: "link",
      onPress() {
        return LinkingDefault.openURL(helpArticleLink.url);
      },
      children: helpArticleLink.linkText,
    };
    tmp15Result2 = closure_8(tmp2(promotionId[19]).Text, obj13);
  }
  items5[2] = tmp15Result2;
  obj12.children = items5;
  items4[2] = closure_9(markAsDismissed(promotionId[19]).Text, obj12);
  const obj14 = { style: tmp.buttonContainer, children: null };
  let buttonCopy = copy.buttonCopy;
  const obj10 = {
    style: tmp.header,
    color: "mobile-text-heading-primary",
    variant: "heading-lg/semibold",
    children: copy.header,
  };
  obj6 = { uri: bottomSheetData.assetUrl };
  tmp2Result = markAsDismissed(promotionId[16]);
  if (buttonCopy == null) {
    const intl = tmp2(promotionId[22]).intl;
    buttonCopy = intl.string(tmp2(promotionId[22]).t.J61px0);
  }
  obj14.children = closure_8(bottomSheetData(promotionId[21]), { text: buttonCopy, onPress: callback1 });
  items4[3] = closure_8(callback, obj14);
  obj5.children = items4;
  obj4.children = closure_9(callback, obj5);
  return closure_8(markAsDismissed(promotionId[15]).BottomSheet, obj4);
}
const View = fn(17).View;
const AnalyticsPages = fn(1071).AnalyticsPages;
const ContentDismissActionType = fn(5000).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: nativeDefault.radii.lg,
  },
  buttonContainer: null,
  header: null,
  body: null,
  image: null,
  video: null,
};
let size = { marginTop: nativeDefault.space.PX_24, width: 335, height: 48 };
obj2.buttonContainer = size;
let obj3 = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: nativeDefault.radii.lg,
};
obj2.header = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
obj2.body = { textAlign: "center" };
const size1 = {
  height: 188,
  width: 335,
  borderRadius: nativeDefault.radii.md,
  marginBottom: nativeDefault.space.PX_24,
};
obj2.image = size1;
let obj4 = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
obj2.video = { borderRadius: nativeDefault.radii.md, marginBottom: nativeDefault.space.PX_24 };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/premium/promotions/native/PremiumMarketingMomentActionSheet.tsx");

export default function PremiumMarketingMomentActionSheet(componentId) {
  ({ bottomSheetData, copy, markAsDismissed } = componentId);
  componentId = componentId.componentId;
  const componentType = componentId.componentType;
  const promotionId = componentId.promotionId;
  const merged = Object.assign(
    componentId,
    Object.assign({
      bottomSheetData: 0,
      copy: 0,
      markAsDismissed: 0,
      componentId: 0,
      componentType: 0,
      promotionId: 0,
    }),
  );
  closure_4 = tmp2;
  const hasBottomSheetData = tmp3;
  const hasCopy = tmp4;
  items = [
    null == bottomSheetData || null == copy,
    markAsDismissed,
    componentId,
    componentType,
    promotionId,
    null != bottomSheetData,
    null != copy,
  ];
  const effect = promotionId.useEffect(() => {
    if (closure_4) {
      const obj2 = { tags: { feature: "premium_marketing_moment" }, extra: null };
      const obj3 = { componentId, componentType, promotionId, hasBottomSheetData, hasCopy };
      obj2.extra = obj3;
      SentryUtilsDefault.captureMessage(
        "PremiumMarketingMomentActionSheet: opened without bottomSheetData or copy",
        obj2,
        "error",
      );
      markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
    }
  }, items);
  let tmp6 = null;
  if (null != bottomSheetData) {
    tmp6 = null;
    if (null != copy) {
      let obj = {};
      const merged1 = Object.assign(merged);
      obj.componentId = componentId;
      obj.componentType = componentType;
      obj.promotionId = promotionId;
      obj.markAsDismissed = markAsDismissed;
      obj.bottomSheetData = bottomSheetData;
      obj.copy = copy;
      tmp6 = closure_8(PremiumMarketingMomentActionSheetContent, obj);
    }
  }
  return tmp6;
}
