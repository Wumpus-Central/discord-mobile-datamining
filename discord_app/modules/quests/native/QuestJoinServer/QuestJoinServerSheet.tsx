// discord_app/modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import AccessibilityAnnouncer4 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import captureAdUserAction from "../../../ads/analytics/captureAdUserAction.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import captureAdUserActionTypes from "../../../ads/analytics/captureAdUserActionTypes.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5307);
let closure_8 = createStyles.createStyles(() => {
  const obj = {
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: nativeDefault.space.PX_12,
      paddingHorizontal: nativeDefault.space.PX_24,
      paddingTop: nativeDefault.space.PX_12,
      paddingBottom: nativeDefault.space.PX_20,
    },
    title: { flex: 1 },
    menu: { alignSelf: "flex-start" },
    surface: null,
    content: null,
    actions: null,
    actionsWithNotice: null,
    buttons: null,
    notice: null,
    noticeContent: null,
    noticeIcon: null,
    noticeCopy: null,
  };
  const obj2 = {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_20,
  };
  obj.surface = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
  const obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
  obj.content = { paddingHorizontal: nativeDefault.space.PX_24 };
  const obj4 = { paddingHorizontal: nativeDefault.space.PX_24 };
  obj.actions = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  const obj5 = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.actionsWithNotice = { paddingTop: nativeDefault.space.PX_16 };
  const obj6 = { paddingTop: nativeDefault.space.PX_16 };
  obj.buttons = { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 };
  const obj7 = { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 };
  obj.notice = {
    marginTop: nativeDefault.space.PX_24,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_12,
  };
  const obj8 = {
    marginTop: nativeDefault.space.PX_24,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_12,
  };
  obj.noticeContent = {
    flexDirection: "row",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_24,
  };
  const size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
  obj.noticeIcon = size;
  const obj9 = { flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 };
  obj.noticeCopy = { flex: 1, gap: nativeDefault.space.PX_4 };
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx");

export default function QuestJoinServerSheet(quest) {
  quest = quest.quest;
  const sourceQuestContent = quest.sourceQuestContent;
  dependencyMap = undefined;
  complete = undefined;
  fetchGuildProfile = undefined;
  closure_7 = undefined;
  let isQuestAccessSuspended;
  c9 = undefined;
  closure_10 = undefined;
  c11 = undefined;
  let notice;
  const questJoinServer = quest(17347).useQuestJoinServer(quest);
  ({ checkState, checkStatus: c2, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  let obj = quest(17347);
  const guildProfile1 = quest(9293).useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  let tmp6 = null;
  if (null != guildProfile) {
    const VISIBLE = tmp(6728).GuildProfileVisibilitySets.VISIBLE;
    tmp6 = null;
    if (VISIBLE.has(guildProfile.visibility)) {
      tmp6 = guildProfile;
    }
  }
  const QuestJoinServerBannerExperiment = tmp(17348).QuestJoinServerBannerExperiment;
  const tmp7 = isQuestAccessSuspended();
  const tmpResult = quest(9293);
  const questCreative = quest(17349).useQuestCreative(quest);
  const tmpResult9 = quest(17349);
  const tmpResult10 = quest(17312);
  let obj2 = { surfaceId: quest(6173).QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent };
  const actionSheetPressHandler = tmpResult10.useActionSheetPressHandler(questCreative, "stack", {
    surfaceId: quest(6173).QuestContent.QUEST_BOTTOM_SHEET,
    sourceQuestContent,
  });
  const bottomSheetWidth = quest(7717).useBottomSheetWidth();
  const tmpResult11 = quest(7717);
  closure_7 = quest(9947).useGetQuestImpressionId();
  const tmpResult12 = quest(9947);
  isQuestAccessSuspended = quest(9806).useIsQuestAccessSuspended();
  const tmpResult13 = quest(9806);
  const tmpResult14 = quest(17350);
  ({ claim: c9, isClaiming, isLoading } = quest(17350).useQuestRewardClaimHandler({ quest, sourceQuestContent }));
  const questRewardClaimHandler = quest(17350).useQuestRewardClaimHandler({ quest, sourceQuestContent });
  items = [fetchGuildProfile];
  const effect = complete.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp14 = "checking" === checkState;
  closure_10 = tmp14;
  const obj11 = complete;
  const tmpResult15 = quest(9806);
  const hasQuestRewardCodeResult = quest(9927).hasQuestRewardCode(quest.config);
  c11 = hasQuestRewardCodeResult;
  let intl = tmp(1113).intl;
  const string = intl.string;
  const t = tmp(1113).t;
  if (claimed) {
    let obj3 = { subtitle: string(t.B2FrZ9), notice: null };
    let obj9 = obj3;
  } else if (complete) {
    const obj4 = { subtitle: string(t["ij5E/5"]), notice: null };
    obj9 = obj4;
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != tmp6) {
      let intl2 = tmp(1113).intl;
      const obj5 = { serverName: tmp6.name };
      stringResult = intl2.formatToPlainString(tmp(1113).t.vKzde0, obj5);
    }
    if ("failed" === checkState) {
      const obj6 = { subtitle: null, notice: null };
      const intl5 = tmp(1113).intl;
      obj6.subtitle = intl5.string(tmp(1113).t.pfadrC);
      const intl6 = tmp(1113).intl;
      obj6.notice = intl6.string(tmp(1113).t.PNVeh1);
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: null };
      const intl4 = tmp(1113).intl;
      obj7.notice = intl4.string(tmp(1113).t.pIsD81);
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: null };
      const intl3 = tmp(1113).intl;
      obj8.notice = intl3.string(tmp(1113).t["GP4/M7"]);
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const intl7 = tmp(1113).intl;
  if (!claimed) {
    const items1 = [tmp14, notice, complete];
    const effect1 = obj11.useEffect(() => {
      let str = "polite";
      if (obj.isAndroid()) {
        str = "assertive";
      }
      if (closure_10) {
        const AccessibilityAnnouncer3 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl2 = util.intl;
        AccessibilityAnnouncer3.announce(intl2.string(util.t.jZljlZ), str);
      } else if (null != notice) {
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        AccessibilityAnnouncer2.announce(tmp3, str);
      } else if (complete) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl = util.intl;
        AccessibilityAnnouncer.announce(intl.string(util.t.IlqtL9), str);
      }
      obj = PlatformUtils;
    }, items1);
    const obj10 = {
      startExpanded: true,
      backgroundStyles: tmp7.surface,
      dismissAccessibilityLabel: null,
      children: null,
    };
    const intl9 = tmp(1113).intl;
    obj10.dismissAccessibilityLabel = intl9.string(tmp(1113).t.vYpV58);
    const obj12 = { style: tmp7.header, children: null };
    const obj13 = {
      quest,
      size: "md",
      progress: tmpResult15.useQuestCompletionDetails(quest).completedRatio,
      withAnimation: false,
    };
    const items2 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17359), obj13), ,];
    const obj14 = { style: tmp7.title, children: null };
    const obj15 = { quest, width: bottomSheetWidth - 48 - 72 - 24 - 32 };
    const items3 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17386), obj15)];
    const obj16 = { variant: "body-sm/normal", color: "text-subtle", children: obj9.subtitle };
    items3[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5826).Text, obj16);
    obj14.children = items3;
    items2[1] = fetchGuildProfile(claimed, obj14);
    const obj17 = { style: tmp7.menu, children: null };
    const obj18 = { size: "sm", variant: "tertiary", accessibilityLabel: null, icon: null, onPress: null };
    const intl10 = tmp(1113).intl;
    obj18.accessibilityLabel = intl10.string(tmp(1113).t["UKOtz+"]);
    const obj19 = { size: "xs", color: sourceQuestContent(575).colors.INTERACTIVE_TEXT_DEFAULT };
    obj18.icon = ACHIEVEMENT_IN_PLATFORM(tmp(7979).MoreHorizontalIcon, obj19);
    obj18.onPress = actionSheetPressHandler;
    obj17.children = ACHIEVEMENT_IN_PLATFORM(tmp(8172).IconButton, obj18);
    items2[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj17);
    obj12.children = items2;
    const items4 = [fetchGuildProfile(claimed, obj12), , ,];
    const obj20 = { style: tmp7.content, children: null };
    let tmp22Result = null != tmp6;
    if (tmp22Result) {
      const obj21 = { profile: tmp6, joined: null, showBanner: null };
      let tmp26 = complete;
      if (!complete) {
        tmp26 = claimed;
      }
      obj21.joined = tmp26;
      obj21.showBanner = QuestJoinServerBannerExperiment.useConfig({
        location: "quest_join_server_mobile_sheet",
      }).showBanner;
      tmp22Result = tmp22(tmp23(17387), obj21);
      const tmp23Result = tmp23(17387);
    }
    obj20.children = tmp22Result;
    items4[1] = ACHIEVEMENT_IN_PLATFORM(claimed, obj20);
    let tmp22Result4 = null != notice;
    if (tmp22Result4) {
      const obj22 = { style: tmp7.notice, children: null };
      const obj23 = { style: tmp7.noticeContent, children: null };
      const obj24 = {
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      const obj25 = {
        size: "custom",
        style: tmp7.noticeIcon,
        color: tmp23(575).colors.ICON_FEEDBACK_INFO,
        accessible: false,
      };
      obj24.children = tmp22(tmp(6039).CircleInformationIcon, obj25);
      const items5 = [tmp22(tmp21, obj24)];
      const obj26 = { style: tmp7.noticeCopy, children: null };
      let tmp22Result3 = "notJoined" === checkState;
      if (tmp22Result3) {
        const obj27 = { variant: "body-md/medium", color: "text-strong", children: null };
        const intl11 = tmp(1113).intl;
        obj27.children = intl11.string(tmp(1113).t.I1oAQ8);
        tmp22Result3 = tmp22(tmp(5826).Text, obj27);
      }
      const items6 = [tmp22Result3];
      const obj28 = { variant: "body-sm/normal", color: "text-subtle", children: notice };
      items6[1] = tmp22(tmp(5826).Text, obj28);
      obj26.children = items6;
      items5[1] = tmp20(tmp21, obj26);
      obj23.children = items5;
      obj22.children = tmp20(tmp21, obj23);
      tmp22Result4 = tmp22(tmp21, obj22);
    }
    items4[2] = tmp22Result4;
    const items7 = [tmp7.actions];
    const obj29 = { style: null, children: null };
    items7[1] = null != notice && tmp7.actionsWithNotice;
    obj29.style = items7;
    const obj30 = { style: tmp7.buttons, children: null };
    if (!claimed) {
      if (!complete) {
        const obj31 = { size: "lg", grow: true, text: null, disabled: null, onPressDisabled: null, onPress: null };
        const intl12 = tmp(1113).intl;
        obj31.text = intl12.string(tmp(1113).t.bnuYkB);
        obj31.disabled = null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended;
        let tmp23Result4;
        if (isQuestAccessSuspended) {
          tmp23Result4 = tmp23(17343);
        }
        obj31.onPressDisabled = tmp23Result4;
        obj31.onPress = function onPress() {
          let tmp2 = null == ACHIEVEMENT_IN_PLATFORM;
          if (!tmp2) {
            tmp2 = isQuestAccessSuspended;
          }
          if (!tmp2) {
            const obj2 = {
              type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
              adCreativeType: AdCreativeType.AdCreativeType.QUEST,
              adCreativeId: quest.id,
              questContentCTA: AnalyticsTypes.QuestContentCTA.JOIN_SERVER,
              surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET,
              sourceQuestContent,
              impressionId: closure_7(),
            };
            captureAdUserAction.captureAdUserAction(obj2);
            LinkingDefault.openURL(ACHIEVEMENT_IN_PLATFORM.deepLink);
          }
        };
        const items8 = [tmp22(tmp(5840).Button, obj31)];
        const obj32 = {
          size: "lg",
          grow: true,
          variant: "secondary",
          text: null,
          icon: null,
          loading: null,
          disabled: null,
          onPressDisabled: null,
          onPress: null,
        };
        const intl13 = tmp(1113).intl;
        obj32.text = intl13.string(tmp(1113).t.NO0i5i);
        const obj33 = { color: tmp23(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
        obj32.icon = tmp22(tmp(14006).RefreshIcon, obj33);
        obj32.loading = tmp14;
        if (!tmp14) {
          tmp14 = isQuestAccessSuspended;
        }
        obj32.disabled = tmp14;
        let tmp23Result5;
        if (isQuestAccessSuspended) {
          tmp23Result5 = tmp23(17343);
        }
        const obj34 = { children: null };
        obj32.onPressDisabled = tmp23Result5;
        obj32.onPress = function onPress() {
          let tmp = closure_10;
          if (!closure_10) {
            tmp = isQuestAccessSuspended;
          }
          if (!tmp) {
            const obj2 = {
              type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
              adCreativeType: AdCreativeType.AdCreativeType.QUEST,
              adCreativeId: quest.id,
              questContentCTA: AnalyticsTypes.QuestContentCTA.DEFIBRILLATOR_IN_PLATFORM_STATUS,
              surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET,
              sourceQuestContent,
              impressionId: closure_7(),
            };
            captureAdUserAction.captureAdUserAction(obj2);
            _undefined();
          }
        };
        items8[1] = tmp22(tmp(5840).Button, obj32);
        obj34.children = items8;
        let tmp22Result5 = tmp20(closure_7, obj34);
      }
      obj30.children = tmp22Result5;
      obj29.children = tmp22(tmp21, obj30);
      items4[3] = tmp22(tmp21, obj29);
      obj10.children = items4;
      return tmp20(tmp(7717).BottomSheet, obj10);
    }
    const obj35 = {
      size: "lg",
      grow: true,
      text: tmp17,
      disabled: null,
      loading: null,
      onPress: null,
      onPressDisabled: null,
    };
    if (claimed) {
      claimed = !hasQuestRewardCodeResult;
    }
    if (!claimed) {
      claimed = isQuestAccessSuspended;
    }
    obj35.disabled = claimed;
    if (!isClaiming) {
      isClaiming = isLoading;
    }
    obj35.loading = isClaiming;
    obj35.onPress = function onPress() {
      let tmp = isQuestAccessSuspended;
      if (!isQuestAccessSuspended) {
        let tmp2 = claimed;
        if (claimed) {
          tmp2 = !c11;
        }
        tmp = tmp2;
      }
      if (!tmp) {
        const obj2 = {
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.CLAIM_REWARD,
          surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET,
          sourceQuestContent,
          impressionId: closure_7(),
        };
        captureAdUserAction.captureAdUserAction(obj2);
        _undefined2();
      }
    };
    let tmp23Result6;
    if (isQuestAccessSuspended) {
      tmp23Result6 = tmp23(17343);
    }
    obj35.onPressDisabled = tmp23Result6;
    tmp22Result5 = tmp22(tmp(5840).Button, obj35);
    const tmp29 = null != notice && tmp7.actionsWithNotice;
  } else {
    const intl8 = tmp(1113).intl;
    const t2 = tmp(1113).t;
    intl8.string(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
}
