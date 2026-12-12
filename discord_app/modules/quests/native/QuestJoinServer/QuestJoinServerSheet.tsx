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
const createStyles = fn(5244);
let closure_8 = createStyles.createStyles((arg0) => {
  const obj = {
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: nativeDefault.space.PX_12,
      paddingHorizontal: nativeDefault.space.PX_30,
      paddingTop: nativeDefault.space.PX_12,
      paddingBottom: nativeDefault.space.PX_20,
    },
    title: null,
    menu: null,
    surface: null,
    rewardArt: null,
    ring: null,
    content: null,
    actions: null,
    notice: null,
  };
  const obj2 = {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_30,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_20,
  };
  obj.title = { flex: 1, gap: nativeDefault.space.PX_4 };
  obj.menu = { alignSelf: "flex-start" };
  const obj3 = { flex: 1, gap: nativeDefault.space.PX_4 };
  obj.surface = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.rewardArt = { borderRadius: nativeDefault.radii.round };
  const size = {
    width: nativeDefault.space.PX_64 + nativeDefault.space.PX_8,
    height: nativeDefault.space.PX_64 + nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.round,
    borderWidth: 3,
    borderColor: null,
    alignItems: "center",
    justifyContent: "center",
  };
  colors = nativeDefault.colors;
  size.borderColor = arg0 ? colors.BORDER_FEEDBACK_POSITIVE : colors.BORDER_SUBTLE;
  obj.ring = size;
  const obj5 = { borderRadius: nativeDefault.radii.round };
  obj.content = { paddingHorizontal: nativeDefault.space.PX_24 };
  const obj6 = { paddingHorizontal: nativeDefault.space.PX_24 };
  obj.actions = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingBottom: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  const obj7 = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingBottom: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.notice = { paddingBottom: nativeDefault.space.PX_16 };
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
  const questJoinServer = quest(17267).useQuestJoinServer(quest);
  ({ checkState, checkStatus: c2, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  let obj = quest(17267);
  const guildProfile1 = quest(9222).useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  let tmp6 = null;
  if (null != guildProfile) {
    const VISIBLE = tmp(6664).GuildProfileVisibilitySets.VISIBLE;
    tmp6 = null;
    if (VISIBLE.has(guildProfile.visibility)) {
      tmp6 = guildProfile;
    }
  }
  const QuestJoinServerBannerExperiment = tmp(17268).QuestJoinServerBannerExperiment;
  let tmp8 = complete;
  if (!complete) {
    tmp8 = claimed;
  }
  const tmp7Result = isQuestAccessSuspended(tmp8);
  const tmpResult = quest(9222);
  const questCreative = quest(17269).useQuestCreative(quest);
  const tmpResult8 = quest(17269);
  const tmpResult9 = quest(17232);
  let obj2 = { surfaceId: quest(6109).QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent };
  const actionSheetPressHandler = tmpResult9.useActionSheetPressHandler(questCreative, "stack", {
    surfaceId: quest(6109).QuestContent.QUEST_BOTTOM_SHEET,
    sourceQuestContent,
  });
  const bottomSheetWidth = quest(7653).useBottomSheetWidth();
  const tmpResult10 = quest(7653);
  closure_7 = quest(9876).useGetQuestImpressionId();
  const tmpResult11 = quest(9876);
  isQuestAccessSuspended = quest(9735).useIsQuestAccessSuspended();
  const tmpResult12 = quest(9735);
  const questRewardClaimHandler = quest(17270).useQuestRewardClaimHandler({ quest, sourceQuestContent });
  ({ claim: c9, isClaiming } = questRewardClaimHandler);
  items = [fetchGuildProfile];
  const effect = complete.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp16 = "checking" === checkState;
  closure_10 = tmp16;
  const obj10 = complete;
  const tmpResult13 = quest(17270);
  const hasQuestRewardCodeResult = quest(9856).hasQuestRewardCode(quest.config);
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
    const items1 = [tmp16, notice, complete];
    const effect1 = obj10.useEffect(() => {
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
    const obj11 = {
      startExpanded: true,
      backgroundStyles: tmp7Result.surface,
      dismissAccessibilityLabel: null,
      children: null,
    };
    const intl9 = tmp(1113).intl;
    obj11.dismissAccessibilityLabel = intl9.string(tmp(1113).t.vYpV58);
    const obj12 = { style: tmp7Result.header, children: null };
    const obj13 = {
      style: tmp7Result.ring,
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const size = { quest, height: 56, width: 56, style: tmp7Result.rewardArt, withAnimation: false };
    obj13.children = ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(14602), size);
    const items2 = [ACHIEVEMENT_IN_PLATFORM(claimed, obj13), ,];
    const obj14 = { style: tmp7Result.title, children: null };
    const obj15 = { quest, width: bottomSheetWidth - 60 - 72 - 24 - 32 };
    const items3 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17306), obj15)];
    const obj16 = { variant: "body-sm/normal", color: "text-muted", children: obj9.subtitle };
    items3[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5762).Text, obj16);
    obj14.children = items3;
    items2[1] = fetchGuildProfile(claimed, obj14);
    const obj17 = { style: tmp7Result.menu, children: null };
    const obj18 = { size: "sm", variant: "tertiary", accessibilityLabel: null, icon: null, onPress: null };
    const intl10 = tmp(1113).intl;
    obj18.accessibilityLabel = intl10.string(tmp(1113).t["UKOtz+"]);
    const obj19 = { size: "xs", color: sourceQuestContent(575).colors.INTERACTIVE_TEXT_DEFAULT };
    obj18.icon = ACHIEVEMENT_IN_PLATFORM(tmp(7913).MoreHorizontalIcon, obj19);
    obj18.onPress = actionSheetPressHandler;
    obj17.children = ACHIEVEMENT_IN_PLATFORM(tmp(8105).IconButton, obj18);
    items2[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj17);
    obj12.children = items2;
    const items4 = [fetchGuildProfile(claimed, obj12), ,];
    const obj20 = { style: tmp7Result.content, children: null };
    let tmp24Result = null != tmp6;
    if (tmp24Result) {
      const obj21 = { profile: tmp6, joined: null, showBanner: null };
      let tmp28 = complete;
      if (!complete) {
        tmp28 = claimed;
      }
      obj21.joined = tmp28;
      obj21.showBanner = QuestJoinServerBannerExperiment.useConfig({
        location: "quest_join_server_mobile_sheet",
      }).showBanner;
      tmp24Result = tmp24(tmp25(17307), obj21);
      const tmp25Result = tmp25(17307);
    }
    obj20.children = tmp24Result;
    items4[1] = ACHIEVEMENT_IN_PLATFORM(claimed, obj20);
    const obj22 = { style: tmp7Result.actions, children: null };
    let tmp24Result2 = null != notice;
    if (tmp24Result2) {
      const obj23 = { style: tmp7Result.notice, children: null };
      let stringResult1;
      if ("notJoined" === checkState) {
        const intl11 = tmp(1113).intl;
        stringResult1 = intl11.string(tmp(1113).t.I1oAQ8);
      }
      const obj24 = { role: "none", type: "info", title: stringResult1, message: notice };
      obj23.children = tmp24(tmp(8102).InlineNotice, obj24);
      tmp24Result2 = tmp24(tmp23, obj23);
    }
    const items5 = [tmp24Result2];
    if (!claimed) {
      if (!complete) {
        const obj25 = { size: "lg", grow: true, text: null, disabled: null, onPressDisabled: null, onPress: null };
        const intl12 = tmp(1113).intl;
        obj25.text = intl12.string(tmp(1113).t.bnuYkB);
        obj25.disabled = null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended;
        let tmp25Result4;
        if (isQuestAccessSuspended) {
          tmp25Result4 = tmp25(17263);
        }
        obj25.onPressDisabled = tmp25Result4;
        obj25.onPress = function onPress() {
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
        const items6 = [tmp24(tmp(5776).Button, obj25)];
        const obj26 = {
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
        obj26.text = intl13.string(tmp(1113).t.NO0i5i);
        const obj27 = { color: tmp25(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
        obj26.icon = tmp24(tmp(13927).RefreshIcon, obj27);
        obj26.loading = tmp16;
        if (!tmp16) {
          tmp16 = isQuestAccessSuspended;
        }
        obj26.disabled = tmp16;
        let tmp25Result5;
        if (isQuestAccessSuspended) {
          tmp25Result5 = tmp25(17263);
        }
        const obj28 = { children: null };
        obj26.onPressDisabled = tmp25Result5;
        obj26.onPress = function onPress() {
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
        items6[1] = tmp24(tmp(5776).Button, obj26);
        obj28.children = items6;
        let tmp24Result3 = tmp22(closure_7, obj28);
      }
      items5[1] = tmp24Result3;
      obj22.children = items5;
      items4[2] = tmp22(tmp23, obj22);
      obj11.children = items4;
      return tmp22(tmp(7653).BottomSheet, obj11);
    }
    const obj29 = {
      size: "lg",
      grow: true,
      text: tmp19,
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
    obj29.disabled = claimed;
    if (!isClaiming) {
      isClaiming = questRewardClaimHandler.isLoading;
    }
    obj29.loading = isClaiming;
    obj29.onPress = function onPress() {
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
    let tmp25Result6;
    if (isQuestAccessSuspended) {
      tmp25Result6 = tmp25(17263);
    }
    obj29.onPressDisabled = tmp25Result6;
    tmp24Result3 = tmp24(tmp(5776).Button, obj29);
  } else {
    const intl8 = tmp(1113).intl;
    const t2 = tmp(1113).t;
    intl8.string(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
}
