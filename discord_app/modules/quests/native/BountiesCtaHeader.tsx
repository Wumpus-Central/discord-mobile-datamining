// discord_app/modules/quests/native/BountiesCtaHeader.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import QuestTypes from "../QuestTypes.tsx";
import AdCreativeType from "../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import common_Video from "../../../components_native/common/Video.tsx";
import AnalyticsActions from "../lib/analytics/AnalyticsActions.tsx";
import AnalyticsTypes from "../lib/analytics/AnalyticsTypes.tsx";
import AssetUtils from "../lib/AssetUtils.tsx";
import BountiesModalActionCreatorsDefault from "BountiesModal/BountiesModalActionCreators.tsx";
import BountiesModalTypes from "BountiesModal/BountiesModalTypes.tsx";
import _modDef17461 from "../../../../discord_assets/assets/quests/bounties/starfield_bg.mp4.js";
import openBountiesNuxPromoSheetDefault from "openBountiesNuxPromoSheet.tsx";
import BountiesBannerBackgroundDefault from "BountiesBannerBackground.tsx";
import _modDef17486 from "../../../../discord_assets/assets/quests/bounties/bounty_banner.mp4.js";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import AdContentSeenStore from "../AdContentSeenStore.tsx";

require = fn;
function StarfieldBackground(isInView) {
  items = [AccessibilityStore];
  let stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = {
    source: null,
    poster: null,
    posterResizeMode: "cover",
    style: null,
    resizeMode: "cover",
    muted: true,
    disableFocus: true,
    preventsDisplaySleepDuringVideoPlayback: false,
    paused: null,
    importantForAccessibility: "no-hide-descendants",
  };
  obj2.source = { uri: _modDef17461 };
  const obj3 = { uri: _modDef17461 };
  const result = AssetUtils.convertVideoToFirstFrameImageWithMediaProxy(_modDef17461);
  obj2.poster = result;
  obj2.style = timestampProducer.absoluteFillObject;
  if (!stateFromStores) {
    stateFromStores = !isInView.isInView;
  }
  obj2.paused = stateFromStores;
  return application_id(common_Video.VideoComponent, obj2);
}
function StartEarningOrbsButton(onPress) {
  const obj = { grow: true, size: "md", variant: "primary-overlay", text: null, onPress: null };
  const intl = util.intl;
  obj.text = intl.string(util.t["1kkbKw"]);
  obj.onPress = onPress.onPress;
  return application_id(components_Button_Button.Button, obj);
}
function BountiesCtaDescription() {
  const obj = { style: closure_15().description, children: null };
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", children: null };
  const intl = util.intl;
  obj2.children = intl.format(util.t["FlR14/"], {
    learnMoreHook(children, arg1) {
      return closure_1_12(
        require("Text/Text").Text,
        {
          variant: "body-sm/medium",
          color: "text-link",
          accessible: true,
          accessibilityRole: "link",
          onPress: openBountiesNuxPromoSheetDefault,
          children,
        },
        arg1,
      );
    },
  });
  obj.children = application_id(Text_Text.Text, obj2);
  return application_id(metroImportDefault, obj);
}
function BountiesEmptyCard(arg0) {
  ({ containerRef, isInView } = arg0);
  const tmp = closure_15();
  _require = tmp;
  const obj = { ref: containerRef, style: tmp.emptyCard, children: null };
  items = [closure_12(StarfieldBackground, { isInView }), , ,];
  const obj2 = { variant: "body-md/semibold", color: "text-strong", children: null };
  const intl = require("util").intl;
  obj2.children = intl.string(require("util").t["4nwvXG"]);
  items[1] = closure_12(require("Text/Text").Heading, obj2);
  const obj3 = { variant: "body-sm/medium", color: "text-default", children: null };
  const intl2 = require("util").intl;
  obj3.children = intl2.format(require("util").t.PfRDXa, {
    learnMoreHook(children, arg1) {
      return application_id(
        Text_Text.Text,
        {
          variant: "body-sm/medium",
          color: "text-default",
          style: emptyLearnMore.emptyLearnMore,
          accessible: true,
          accessibilityRole: "link",
          onPress: openBountiesNuxPromoSheetDefault,
          children,
        },
        arg1,
      );
    },
  });
  items[2] = closure_12(require("Text/Text").Text, obj3);
  items[3] = closure_12(closure_7, { pointerEvents: "none", style: tmp.emptyCardBorder });
  obj.children = items;
  return closure_13(closure_7, obj);
}
function BountiesCtaHeaderInner(bounties) {
  bounties = bounties.bounties;
  ({ footer, isInView } = bounties);
  const tmp = closure_15();
  let tmp7Result = null != footer;
  items = [AdContentSeenStore];
  const items1 = [bounties];
  const stateFromStores = bounties(504).useStateFromStores(
    items,
    () => bounties.some((id) => !closure_1_9.hasSeen(bounties(closure_1_2[18]).AdCreativeType.BOUNTY, id.id)),
    items1,
  );
  const items2 = [bounties];
  const callback = noop.useCallback(() => {
    const obj = AnalyticsActions;
    const result = obj.trackAdContentClicked({
      adContentId,
      adCreativeType: AdCreativeType.AdCreativeType.BOUNTY,
      questContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      questContentCTA: AnalyticsTypes.QuestContentCTA.START_BOUNTY,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      questContentPosition: 0,
    });
    const obj2 = {
      adContentId,
      adCreativeType: AdCreativeType.AdCreativeType.BOUNTY,
      questContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      questContentCTA: AnalyticsTypes.QuestContentCTA.START_BOUNTY,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      questContentPosition: 0,
    };
    const obj3 = BountiesModalActionCreatorsDefault;
    obj3.showModal({
      bountyId: bounties[0].id,
      sourceQuestContent: QuestTypes.QuestContent.VIDEO_MODAL_MOBILE,
      variant: BountiesModalTypes.BountiesModalVariant.VERTICAL_SCROLL,
    });
  }, items2);
  let obj2 = { ref: bounties.containerRef, style: tmp.container, children: null };
  const items3 = [tmp.bannerClip];
  let tmp9Result2 = !tmp7Result;
  let headerRoundedBottom = tmp9Result2;
  if (!tmp7Result) {
    headerRoundedBottom = tmp.headerRoundedBottom;
  }
  let obj3 = { style: items3, children: null };
  items3[1] = headerRoundedBottom;
  const obj4 = { uri: null, isInView: null, style: null, children: null };
  let obj = bounties(504);
  obj4.uri = _modDef17486;
  obj4.isInView = isInView;
  const items4 = [tmp.header, ,];
  let headerWithFooter = tmp7Result;
  if (tmp7Result) {
    headerWithFooter = tmp.headerWithFooter;
  }
  items4[1] = headerWithFooter;
  let headerRoundedBottom2 = tmp9Result2;
  if (!tmp7Result) {
    headerRoundedBottom2 = tmp.headerRoundedBottom;
  }
  items4[2] = headerRoundedBottom2;
  obj4.style = items4;
  let tmp9Result = stateFromStores;
  if (stateFromStores) {
    ({ newPill: obj5.containerStyle, newPillText: obj5.textStyle } = tmp);
    tmp9Result = closure_12(tmp3(1189).NewTag, { variant: "body-xs/semibold", containerStyle: null, textStyle: null });
    const obj6 = { variant: "body-xs/semibold", containerStyle: null, textStyle: null };
  }
  const items5 = [tmp9Result];
  const items6 = [tmp.headerTextBox];
  let headerTextBoxWithFooter = tmp7Result;
  if (tmp7Result) {
    headerTextBoxWithFooter = tmp.headerTextBoxWithFooter;
  }
  const obj7 = { style: items6, children: null };
  items6[1] = headerTextBoxWithFooter;
  const obj8 = { variant: "body-lg/semibold", color: "text-strong", children: null };
  const intl = tmp3(1114).intl;
  obj8.children = intl.string(bounties(1114).t["4nwvXG"]);
  const items7 = [closure_12(bounties(5827).Heading, obj8), closure_12(BountiesCtaDescription, {})];
  if (!tmp7Result) {
    const obj9 = { onPress: callback };
    tmp9Result2 = closure_12(StartEarningOrbsButton, obj9);
  }
  items7[2] = tmp9Result2;
  obj7.children = items7;
  items5[1] = closure_13(closure_7, obj7);
  obj4.children = items5;
  obj3.children = closure_13(BountiesBannerBackgroundDefault, obj4);
  const items8 = [closure_12(closure_7, obj3)];
  if (tmp7Result) {
    const obj10 = { style: tmp.footerClip, children: null };
    const obj11 = { isInView };
    const items9 = [closure_12(StarfieldBackground, obj11), footer];
    const obj12 = { style: tmp.footerCta, children: null };
    const obj23 = { onPress: callback };
    obj12.children = closure_12(StartEarningOrbsButton, obj23);
    items9[2] = closure_12(closure_7, obj12);
    obj10.children = items9;
    tmp7Result = closure_13(closure_7, obj10);
  }
  items8[1] = tmp7Result;
  obj2.children = items8;
  return closure_13(closure_7, obj2);
}
let closure_3 = ["bounties", "isEmptyOrCompleted"];
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const QuestConstants = fn(6173);
({ BountyCarouselEmptyStateReason: closure_10, DEFAULT_PLACEHOLDER_ENTRYPOINT_BOUNTY_ID: closure_11 } = QuestConstants);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const sum = 26 + nativeDefault.space.PX_8 + nativeDefault.space.PX_16;
const minHeight = 472 - (sum + fn(5846).MEDIUM_BUTTON_HEIGHT + nativeDefault.space.PX_20 + 170);
const createStyles = fn(5299);
let closure_15 = createStyles.createStyles(() => {
  const obj = {
    container: {
      width: "100%",
      backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderBottomWidth: 1,
      borderColor: nativeDefault.colors.BORDER_MUTED,
      borderBottomLeftRadius: nativeDefault.radii.xxl,
      borderBottomRightRadius: nativeDefault.radii.xxl,
      overflow: "hidden",
    },
    emptyCard: null,
    emptyCardBorder: null,
    emptyLearnMore: null,
    bannerClip: null,
    footerClip: null,
    header: null,
    headerWithFooter: null,
    headerRoundedBottom: null,
    newPill: null,
    newPillText: null,
    headerTextBox: null,
    headerTextBoxWithFooter: null,
    description: null,
    footerCta: null,
  };
  const obj2 = {
    width: "100%",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    borderBottomLeftRadius: nativeDefault.radii.xxl,
    borderBottomRightRadius: nativeDefault.radii.xxl,
    overflow: "hidden",
  };
  obj.emptyCard = {
    marginTop: nativeDefault.space.PX_8,
    marginHorizontal: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  };
  const obj4 = {};
  const merged = Object.assign(timestampProducer.absoluteFillObject);
  obj4.borderWidth = 1;
  obj4.borderColor = nativeDefault.colors.BORDER_MUTED;
  obj4.borderRadius = nativeDefault.radii.lg;
  obj.emptyCardBorder = obj4;
  obj.emptyLearnMore = { textDecorationLine: "underline" };
  obj.bannerClip = { overflow: "hidden" };
  const obj3 = {
    marginTop: nativeDefault.space.PX_8,
    marginHorizontal: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  };
  obj.footerClip = {
    overflow: "hidden",
    borderBottomLeftRadius: nativeDefault.radii.xxl,
    borderBottomRightRadius: nativeDefault.radii.xxl,
  };
  const obj5 = {
    overflow: "hidden",
    borderBottomLeftRadius: nativeDefault.radii.xxl,
    borderBottomRightRadius: nativeDefault.radii.xxl,
  };
  obj.header = {
    width: "100%",
    minHeight: 296,
    justifyContent: "flex-end",
    overflow: "hidden",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.headerWithFooter = { minHeight };
  const obj6 = {
    width: "100%",
    minHeight: 296,
    justifyContent: "flex-end",
    overflow: "hidden",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  const obj7 = { minHeight };
  obj.headerRoundedBottom = {
    borderBottomLeftRadius: nativeDefault.radii.xxl,
    borderBottomRightRadius: nativeDefault.radii.xxl,
  };
  const rect = {
    position: "absolute",
    top: nativeDefault.space.PX_20,
    left: nativeDefault.space.PX_20,
    zIndex: 1,
    backgroundColor: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_BACKGROUND_DEFAULT,
    borderRadius: nativeDefault.radii.round,
    paddingHorizontal: nativeDefault.space.PX_8,
    paddingVertical: 2,
  };
  obj.newPill = rect;
  const obj8 = { borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl };
  obj.newPillText = { color: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT };
  const obj9 = { color: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT };
  obj.headerTextBox = {
    paddingBottom: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_20,
    gap: nativeDefault.space.PX_8,
  };
  const obj10 = {
    paddingBottom: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_20,
    gap: nativeDefault.space.PX_8,
  };
  obj.headerTextBoxWithFooter = { paddingBottom: nativeDefault.space.PX_12 };
  obj.description = { marginBottom: 16 };
  const obj11 = { paddingBottom: nativeDefault.space.PX_12 };
  obj.footerCta = {
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_20,
    paddingHorizontal: nativeDefault.space.PX_20,
  };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/BountiesCtaHeader.tsx");

export default noop.memo(function BountiesCtaHeader(bounties) {
  const tmp2 = isInView(bounties[27])();
  const containerRef = tmp2.containerRef;
  isInView = tmp2.isInView;
  bounties = bounties.bounties;
  const isEmptyOrCompleted = bounties.isEmptyOrCompleted;
  closure_3 = _objectWithoutProperties(bounties, closure_3);
  if (!(undefined !== isEmptyOrCompleted && isEmptyOrCompleted)) {
    const bountyCarouselEmptyStateAnalytics = containerRef(tmp[28]).useBountyCarouselEmptyStateAnalytics(null);
    const obj2 = { theme: containerRef(tmp[30]).ThemeTypes.DARK, children: null };
    if (tmp3) {
      const obj3 = { containerRef, isInView };
      let tmp9Result = closure_12(BountiesEmptyCard, obj3);
    } else {
      const obj4 = {
        adContentId,
        adCreativeType: tmp7(tmp[18]).AdCreativeType.BOUNTY,
        questContent: tmp7(tmp[20]).QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
        questContentPosition: 0,
        overrideVisibility: isInView,
        sourceQuestContent: tmp7(tmp[20]).QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
        children() {
          const obj = {};
          const merged = Object.assign(closure_3);
          obj.bounties = bounties;
          obj.containerRef = containerRef;
          obj.isInView = isInView;
          return application_id(BountiesCtaHeaderInner, obj);
        },
      };
      tmp9Result = closure_12(tmp7(tmp[31]).QuestContentImpressionTrackerNative, obj4);
    }
    obj2.children = tmp9Result;
    return closure_12(containerRef(tmp[29]).ThemeContextProvider, obj2);
  } else if (0 === bounties.length) {
    let COMPLETED = constants.EMPTY;
  } else {
    COMPLETED = constants.COMPLETED;
  }
});
