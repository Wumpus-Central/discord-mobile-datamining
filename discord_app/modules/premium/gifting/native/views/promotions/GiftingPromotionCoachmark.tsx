// discord_app/modules/premium/gifting/native/views/promotions/GiftingPromotionCoachmark.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import usePreviousDefault from "../../../../../../hooks/usePrevious.tsx";
import LinkingDefault from "../../../../../../lib/native/Linking.tsx";
import useAnalyticsLocationsDefault from "../../../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../../../app_analytics/AnalyticsLocation.tsx";
import utils_openGiftModal from "../../../../native/utils/openGiftModal.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../../../a11y/AccessibilityStore.tsx";
import PromotionsStore from "../../../../promotions/PromotionsStore.tsx";

require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticsSections: metroImportDefault, AnalyticsObjects: closure_8, AnalyticsPages: closure_9 } = Constants);
const ContentDismissActionType = fn(5088).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  container: { alignItems: "center", padding: nativeDefault.space.PX_16 },
  textContainer: null,
  text: null,
  countdownBadge: null,
  imageShared: null,
};
let obj3 = { alignItems: "center", padding: nativeDefault.space.PX_16 };
obj2.textContainer = {
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_24,
};
obj2.text = { textAlign: "center" };
let obj4 = {
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_24,
};
obj2.countdownBadge = { alignSelf: "center", marginTop: nativeDefault.space.PX_24 };
let size = { height: 188, width: 335, borderRadius: nativeDefault.radii.sm };
obj2.imageShared = size;
let closure_14 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/premium/gifting/native/views/promotions/GiftingPromotionCoachmark.tsx",
);

export default function GiftingPromotionCoachmarkActionSheet(arg0) {
  ({ coachmarkComponent, markAsDismissed } = arg0);
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  closure_4 = undefined;
  let analyticsLocations;
  let url;
  const tmp = closure_14();
  items = [analyticsLocations];
  const stateFromStores = markAsDismissed(504).useStateFromStores(items, () => analyticsLocations.useReducedMotion);
  let obj = markAsDismissed(504);
  let asset;
  if (coachmarkComponent != null) {
    asset = coachmarkComponent.asset;
  }
  const themeAndReducedMotionAwareAssetUrl = markAsDismissed(10502).useThemeAndReducedMotionAwareAssetUrl(asset);
  const GiftPromotionReminderExperiment = markAsDismissed(10492).GiftPromotionReminderExperiment;
  let enabled = GiftPromotionReminderExperiment.useConfig({ location: "GiftingPromotionCoachmarkActionSheet" }).enabled;
  let obj2 = markAsDismissed(10502);
  const items1 = [url];
  const stateFromStores1 = markAsDismissed(504).useStateFromStores(items1, () => url.getGiftPromotion());
  const tmp2Result = markAsDismissed(504);
  let endDate;
  if (stateFromStores1 != null) {
    endDate = stateFromStores1.endDate;
  }
  const tickingFormattedLimitedOfferTimeLeft = markAsDismissed(10503).useTickingFormattedLimitedOfferTimeLeft(endDate);
  importDefault = tmp10;
  const tmp12 = usePreviousDefault(null != stateFromStores1);
  dependencyMap = tmp12;
  noop = tmp13;
  const tmp14 = usePreviousDefault(null != tickingFormattedLimitedOfferTimeLeft);
  closure_4 = tmp14;
  const items2 = [
    tmp14,
    null != tickingFormattedLimitedOfferTimeLeft,
    null != stateFromStores1,
    tmp12,
    markAsDismissed,
  ];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      if (!closure_1) {
        ActionSheetActionCreatorsDefault.hideActionSheet();
      }
    }
    let tmp5 = closure_4;
    if (closure_4) {
      tmp5 = !closure_3;
    }
    if (tmp5) {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
    }
  }, items2);
  const tmp2Result3 = markAsDismissed(10503);
  analyticsLocations = useAnalyticsLocationsDefault(
    AnalyticsLocationDefault.GIFTING_PROMOTION_COACHMARK,
  ).analyticsLocations;
  const items3 = [analyticsLocations, markAsDismissed];
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
    const obj3 = {
      analyticsLocation: {
        page: constants3.PREMUIM_UPSELL_GIFTING_PROMOTION,
        section: constants.FOOTER,
        object: constants2.BUTTON_CTA,
      },
      analyticsLocations,
    };
    utils_openGiftModal.openGiftModal(obj3);
  }, items3);
  let helpArticle;
  if (null != coachmarkComponent) {
    if ("helpArticle" in coachmarkComponent) {
      helpArticle = coachmarkComponent.helpArticle;
    }
  }
  const helpArticleLinkProps = markAsDismissed(13989).getHelpArticleLinkProps(helpArticle, "");
  url = undefined;
  if (helpArticleLinkProps != null) {
    url = helpArticleLinkProps.url;
  }
  [][0] = url;
  let tmp23Result2 = null;
  if (null != coachmarkComponent) {
    let obj3 = {
      startExpanded: true,
      onDismiss() {
        return markAsDismissed(ContentDismissActionType.USER_DISMISS);
      },
      children: null,
    };
    const obj4 = { style: tmp.container, children: null };
    let tmp23Result = null != themeAndReducedMotionAwareAssetUrl;
    if (tmp23Result) {
      const obj5 = { source: null, style: null, enableAnimation: null };
      const obj6 = { uri: themeAndReducedMotionAwareAssetUrl };
      obj5.source = obj6;
      obj5.style = tmp.imageShared;
      obj5.enableAnimation = !stateFromStores;
      tmp23Result = closure_11(tmp11(5958), obj5);
    }
    const items4 = [tmp23Result, , ,];
    if (enabled) {
      enabled = null != tickingFormattedLimitedOfferTimeLeft;
    }
    if (enabled) {
      const obj7 = { text: tickingFormattedLimitedOfferTimeLeft, style: tmp.countdownBadge };
      enabled = closure_11(tmp11(10505), obj7);
    }
    items4[1] = enabled;
    const obj8 = { style: tmp.textContainer, children: null };
    const obj9 = {
      style: tmp.text,
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      children: coachmarkComponent.header,
    };
    const items5 = [closure_11(markAsDismissed(5762).Heading, obj9)];
    const obj10 = { style: tmp.text, variant: "body-md/normal", color: "text-default", children: null };
    const items6 = [coachmarkComponent.body];
    let tmp24Result = null != helpArticleLinkProps;
    if (tmp24Result) {
      const obj11 = { children: null };
      const obj12 = {
        color: "text-link",
        variant: "body-md/normal",
        accessibilityRole: "link",
        onPress: tmp21,
        children: helpArticleLinkProps.linkText,
      };
      const items7 = [" ", closure_11(markAsDismissed(5762).Text, obj12)];
      obj11.children = items7;
      tmp24Result = closure_13(closure_12, obj11);
    }
    items6[1] = tmp24Result;
    obj10.children = items6;
    items5[1] = closure_13(markAsDismissed(5762).Text, obj10);
    obj8.children = items5;
    items4[2] = closure_13(closure_4, obj8);
    const obj13 = { grow: true, icon: null, text: null, onPress: null };
    const obj14 = { size: "sm", color: tmp11(575).colors.WHITE };
    obj13.icon = closure_11(markAsDismissed(12599).GiftIcon, obj14);
    const intl = markAsDismissed(1113).intl;
    obj13.text = intl.string(markAsDismissed(1113).t.Ve9Ge6);
    obj13.onPress = callback;
    items4[3] = closure_11(markAsDismissed(5776).Button, obj13);
    obj4.children = items4;
    obj3.children = closure_13(closure_4, obj4);
    tmp23Result2 = closure_11(markAsDismissed(7652).BottomSheet, obj3);
  }
  return tmp23Result2;
}
