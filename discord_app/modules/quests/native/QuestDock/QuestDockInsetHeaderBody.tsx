// discord_app/modules/quests/native/QuestDock/QuestDockInsetHeaderBody.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../../design/void/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import QuestRewardTileDefault from "../QuestRewardTile.tsx";
import QuestDockRewardTileDefault from "../QuestDockRewardTile.tsx";
import QuestDockHooks from "QuestDockHooks.tsx";
import QuestDockBlurredContentBackgroundDefault from "QuestDockBlurredContentBackground.tsx";
import PremiumRewardGradientDefault from "../PremiumRewardGradient.tsx";
import QuestDockVisibilityContextDefault from "QuestDockVisibilityContext.tsx";
import MobileQuestBarStandardCtaExperiment2 from "../../experiments/MobileQuestBarStandardCtaExperiment.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const QuestsExperimentLocations = fn(6014).QuestsExperimentLocations;
const QuestDockConstants = fn(16918);
const QUEST_DOCK_EXPANDED_PADDING_BOTTOM = QuestDockConstants.QUEST_DOCK_EXPANDED_PADDING_BOTTOM;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_80 = nativeDefault.space.PX_80;
const createStyles = fn(5154);
let obj = {
  rewardTile: { borderRadius: nativeDefault.radii.lg },
  wrapper: {
    flexGrow: 1,
    flexShrink: 0,
    justifyContent: "flex-end",
    paddingHorizontal: QuestDockConstants.QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
    paddingBottom: QUEST_DOCK_EXPANDED_PADDING_BOTTOM,
    pointerEvents: "box-none",
  },
  rewardContentContainer: { position: "relative" },
  rewardContentWrapper: null,
  contentBadge: null,
  rewardContent: null,
  rewardContentCopy: null,
  premiumRewardPerkPill: null,
  titleRow: null,
  questDockCtaWrapper: null,
  questDockCta: null,
  questDockCtaStandardRadius: null,
  questDockCtaRow: null,
  questDockCtaSaparator: null,
};
let obj3 = { borderRadius: nativeDefault.radii.lg };
obj.rewardContentWrapper = {
  borderRadius: nativeDefault.modules.mobile.QUEST_DOCK_BORDER_RADIUS,
  overflow: "hidden",
  padding: 8,
  paddingRight: 16,
};
const rect = { position: "absolute", top: -10, right: nativeDefault.space.PX_12, zIndex: 1 };
obj.contentBadge = rect;
obj.rewardContent = { alignItems: "center", flexDirection: "row", gap: 16 };
obj.rewardContentCopy = { flexGrow: 1, flexShrink: 1, gap: 4 };
obj.premiumRewardPerkPill = { alignSelf: "flex-start" };
let obj4 = {
  borderRadius: nativeDefault.modules.mobile.QUEST_DOCK_BORDER_RADIUS,
  overflow: "hidden",
  padding: 8,
  paddingRight: 16,
};
obj.titleRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexWrap: "wrap" };
obj.questDockCtaWrapper = { marginTop: 12, paddingHorizontal: 4, paddingTop: 16, position: "relative" };
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexWrap: "wrap" };
obj.questDockCta = { borderRadius: nativeDefault.radii.round };
let obj6 = { borderRadius: nativeDefault.radii.round };
obj.questDockCtaStandardRadius = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
let obj7 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
obj.questDockCtaRow = {
  alignSelf: "stretch",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
};
const rect1 = {
  position: "absolute",
  left: -12,
  right: -12,
  top: 0,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
  height: 1,
  opacity: 1,
};
obj.questDockCtaSaparator = rect1;
let closure_10 = createStyles.createStyles(obj);
let obj8 = { alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockInsetHeaderBody.tsx");

export default noop.memo(function QuestDockInsetHeaderBody(showBonusOrbsGradient) {
  ({ premiumRewardPerkPill, contentBadge, ctaText, onCtaPress, renderCtaIcon, ctaButtonVariant } =
    showBonusOrbsGradient);
  ({ rewardTile, title, description } = showBonusOrbsGradient);
  if (ctaButtonVariant === undefined) {
    ctaButtonVariant = "primary";
  }
  ({ ctaLoading, secondaryCta } = showBonusOrbsGradient);
  if (ctaLoading === undefined) {
    ctaLoading = false;
  }
  let flag = showBonusOrbsGradient.showBonusOrbsGradient;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_10();
  const isQuestDockExpanded = QuestDockHooks.useIsQuestDockExpanded();
  let isVisibleToUser = noop.useContext(QuestDockVisibilityContextDefault).isVisibleToUser;
  const MobileQuestBarStandardCtaExperiment = MobileQuestBarStandardCtaExperiment2.MobileQuestBarStandardCtaExperiment;
  if (isVisibleToUser) {
    isVisibleToUser = isQuestDockExpanded;
  }
  if (isVisibleToUser) {
    isVisibleToUser = "shiny" === ctaButtonVariant;
  }
  const obj3 = { visible: flag, glow: true, style: null, children: null };
  items = [tmp.wrapper];
  const obj4 = { paddingBottom: null };
  const obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  obj4.paddingBottom = Math.max(useSafeAreaInsetsDefault().bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM);
  items[1] = obj4;
  obj3.style = items;
  const obj5 = { style: tmp.rewardContentContainer, children: null };
  const obj6 = { style: tmp.rewardContentWrapper, children: null };
  const items1 = [metroImportDefault(QuestDockBlurredContentBackgroundDefault, {})];
  const obj7 = { style: tmp.rewardContent, children: null };
  const items2 = [rewardTile];
  const obj8 = { style: tmp.rewardContentCopy, children: null };
  let tmp9Result = null != premiumRewardPerkPill;
  if (tmp9Result) {
    const obj9 = { style: tmp.premiumRewardPerkPill, children: premiumRewardPerkPill };
    tmp9Result = metroImportDefault(View, obj9);
  }
  const items3 = [tmp9Result, ,];
  const tmp5Result = PremiumRewardGradientDefault;
  items3[1] = metroImportDefault(View, {
    style: tmp.titleRow,
    children: metroImportDefault(Text_Text.Text, {
      variant: "heading-sm/semibold",
      color: "mobile-text-heading-primary",
      children: title,
    }),
  });
  items3[2] = metroImportDefault(Text_Text.Text, {
    color: "text-default",
    variant: "body-sm/normal",
    children: description,
  });
  obj8.children = items3;
  items2[1] = React5(View, obj8);
  obj7.children = items2;
  items1[1] = React5(View, obj7);
  obj6.children = items1;
  const items4 = [React5(View, obj6)];
  let tmp9Result3 = null != contentBadge;
  if (tmp9Result3) {
    const obj11 = { style: tmp.contentBadge, children: contentBadge };
    tmp9Result3 = metroImportDefault(View, obj11);
  }
  items4[1] = tmp9Result3;
  obj5.children = items4;
  const items5 = [React5(View, obj5)];
  const obj12 = { style: tmp.questDockCtaWrapper, children: null };
  const items6 = [metroImportDefault(View, { style: tmp.questDockCtaSaparator })];
  const obj14 = { style: tmp.questDockCtaRow, children: null };
  const items7 = [secondaryCta];
  if ("primary" === ctaButtonVariant) {
    const obj15 = { variant: "primary", grow: true, onPress: onCtaPress, loading: ctaLoading, icon: null, text: null };
    let renderCtaIconResult;
    if (renderCtaIcon != null) {
      renderCtaIconResult = renderCtaIcon();
    }
    obj15.icon = renderCtaIconResult;
    obj15.text = ctaText;
    let tmp9Result4 = metroImportDefault(components_Button_Button.Button, obj15);
  } else {
    const obj16 = {
      style: MobileQuestBarStandardCtaExperiment.useConfig(obj2, { autoTrackExposure: isVisibleToUser }).enabled
        ? tmp.questDockCtaStandardRadius
        : tmp.questDockCta,
      onPress: onCtaPress,
      loading: ctaLoading,
      renderIcon: renderCtaIcon,
      text: ctaText,
      shineDisabled: !isQuestDockExpanded,
    };
    tmp9Result4 = metroImportDefault(native.ShinyButton, obj16);
  }
  items7[1] = tmp9Result4;
  obj14.children = items7;
  items6[1] = React5(View, obj14);
  obj12.children = items6;
  items5[1] = React5(View, obj12);
  obj3.children = items5;
  return React5(tmp5Result, obj3);
});
export function QuestDockBodyRewardTile(arg0) {
  const obj = {};
  const tmp = closure_10();
  const merged = Object.assign(arg0);
  obj.height = PX_80;
  obj.width = PX_80;
  obj.style = tmp.rewardTile;
  return metroImportDefault(QuestDockRewardTileDefault, obj);
}
export function QuestDockBodyQuestRewardTile(arg0) {
  const obj = {};
  const tmp = closure_10();
  const merged = Object.assign(arg0);
  obj.height = PX_80;
  obj.width = PX_80;
  obj.style = tmp.rewardTile;
  return metroImportDefault(QuestRewardTileDefault, obj);
}
