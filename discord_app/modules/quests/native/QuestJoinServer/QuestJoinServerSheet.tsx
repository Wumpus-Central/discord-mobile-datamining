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
const createStyles = fn(5310);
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
  const questJoinServer = quest(17361).useQuestJoinServer(quest);
  ({ checkState, checkStatus: c2, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  let obj = quest(17361);
  const guildProfile1 = quest(9299).useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  const tmp6 = isQuestAccessSuspended();
  const tmpResult = quest(9299);
  const questCreative = quest(17362).useQuestCreative(quest);
  const tmpResult10 = quest(17362);
  const tmpResult11 = quest(17326);
  let obj2 = { surfaceId: quest(6179).QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent };
  const actionSheetPressHandler = tmpResult11.useActionSheetPressHandler(questCreative, "stack", {
    surfaceId: quest(6179).QuestContent.QUEST_BOTTOM_SHEET,
    sourceQuestContent,
  });
  const bottomSheetRef1 = quest(8802).useBottomSheetRef();
  ({ bottomSheetRef, bottomSheetClose } = bottomSheetRef1);
  const tmpResult12 = quest(8802);
  const bottomSheetWidth = quest(7723).useBottomSheetWidth();
  const tmpResult13 = quest(7723);
  closure_7 = quest(9953).useGetQuestImpressionId();
  const tmpResult14 = quest(9953);
  isQuestAccessSuspended = quest(9812).useIsQuestAccessSuspended();
  const tmpResult15 = quest(9812);
  const tmpResult16 = quest(17363);
  ({ claim: c9, isClaiming, isLoading } = quest(17363).useQuestRewardClaimHandler({ quest, sourceQuestContent }));
  const questRewardClaimHandler = quest(17363).useQuestRewardClaimHandler({ quest, sourceQuestContent });
  items = [fetchGuildProfile];
  const effect = complete.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp14 = "checking" === checkState;
  closure_10 = tmp14;
  const obj12 = complete;
  const tmpResult17 = quest(9812);
  const hasQuestRewardCodeResult = quest(9933).hasQuestRewardCode(quest.config);
  c11 = hasQuestRewardCodeResult;
  let intl = tmp(1114).intl;
  const string = intl.string;
  const t = tmp(1114).t;
  if (claimed) {
    let obj3 = { subtitle: string(t.B2FrZ9), notice: null };
    let obj9 = obj3;
  } else if (complete) {
    const obj4 = { subtitle: string(t["ij5E/5"]), notice: null };
    obj9 = obj4;
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != guildProfile) {
      let intl2 = tmp(1114).intl;
      const obj5 = { serverName: guildProfile.name };
      stringResult = intl2.formatToPlainString(tmp(1114).t.vKzde0, obj5);
    }
    if ("failed" === checkState) {
      const obj6 = { subtitle: null, notice: null };
      const intl5 = tmp(1114).intl;
      obj6.subtitle = intl5.string(tmp(1114).t.pfadrC);
      const intl6 = tmp(1114).intl;
      obj6.notice = intl6.string(tmp(1114).t.PNVeh1);
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: null };
      const intl4 = tmp(1114).intl;
      obj7.notice = intl4.string(tmp(1114).t.pIsD81);
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: null };
      const intl3 = tmp(1114).intl;
      obj8.notice = intl3.string(tmp(1114).t["GP4/M7"]);
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const intl7 = tmp(1114).intl;
  if (!claimed) {
    const items1 = [tmp14, notice, complete];
    const effect1 = obj12.useEffect(() => {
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
      ref: bottomSheetRef,
      handleDisabled: true,
      startExpanded: true,
      backgroundStyles: tmp6.surface,
      children: null,
    };
    const obj11 = { accessibilityLabel: null, onPress: null };
    const intl9 = tmp(1114).intl;
    obj11.accessibilityLabel = intl9.string(tmp(1114).t.vYpV58);
    obj11.onPress = bottomSheetClose;
    const items2 = [ACHIEVEMENT_IN_PLATFORM(tmp(7728).ActionSheetHeaderBar, obj11), , , ,];
    const obj13 = { style: tmp6.header, children: null };
    const obj14 = {
      quest,
      size: "md",
      progress: tmpResult17.useQuestCompletionDetails(quest).completedRatio,
      withAnimation: false,
      customRingWidth: 4,
    };
    const items3 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17372), obj14), ,];
    const obj15 = { style: tmp6.title, children: null };
    const obj16 = { quest, width: bottomSheetWidth - 48 - 72 - 24 - 32 };
    const items4 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17399), obj16)];
    const obj17 = { variant: "body-sm/normal", color: "text-subtle", children: obj9.subtitle };
    items4[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5831).Text, obj17);
    obj15.children = items4;
    items3[1] = fetchGuildProfile(claimed, obj15);
    const obj18 = { style: tmp6.menu, children: null };
    const obj19 = { size: "sm", variant: "tertiary", accessibilityLabel: null, icon: null, onPress: null };
    const intl10 = tmp(1114).intl;
    obj19.accessibilityLabel = intl10.string(tmp(1114).t["UKOtz+"]);
    const obj20 = { size: "xs", color: sourceQuestContent(575).colors.INTERACTIVE_TEXT_DEFAULT };
    obj19.icon = ACHIEVEMENT_IN_PLATFORM(tmp(7985).MoreHorizontalIcon, obj20);
    obj19.onPress = actionSheetPressHandler;
    obj18.children = ACHIEVEMENT_IN_PLATFORM(tmp(8178).IconButton, obj19);
    items3[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj18);
    obj13.children = items3;
    items2[1] = fetchGuildProfile(claimed, obj13);
    const obj21 = { style: tmp6.content, children: null };
    let tmp21Result = null != guildProfile;
    if (tmp21Result) {
      const obj22 = { profile: guildProfile, joined: null };
      let tmp26 = complete;
      if (!complete) {
        tmp26 = claimed;
      }
      obj22.joined = tmp26;
      tmp21Result = tmp21(tmp23(17400), obj22);
      const tmp23Result = tmp23(17400);
    }
    obj21.children = tmp21Result;
    items2[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj21);
    let tmp21Result4 = null != notice;
    if (tmp21Result4) {
      const obj23 = { style: tmp6.notice, children: null };
      const obj24 = { style: tmp6.noticeContent, children: null };
      const obj25 = {
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      const obj26 = {
        size: "custom",
        style: tmp6.noticeIcon,
        color: tmp23(575).colors.ICON_FEEDBACK_INFO,
        accessible: false,
      };
      obj25.children = tmp21(tmp(6044).CircleInformationIcon, obj26);
      const items5 = [tmp21(tmp22, obj25)];
      const obj27 = { style: tmp6.noticeCopy, children: null };
      let tmp21Result3 = "notJoined" === checkState;
      if (tmp21Result3) {
        const obj28 = { variant: "body-md/medium", color: "text-strong", children: null };
        const intl11 = tmp(1114).intl;
        obj28.children = intl11.string(tmp(1114).t.I1oAQ8);
        tmp21Result3 = tmp21(tmp(5831).Text, obj28);
      }
      const items6 = [tmp21Result3];
      const obj29 = { variant: "body-sm/normal", color: "text-subtle", children: notice };
      items6[1] = tmp21(tmp(5831).Text, obj29);
      obj27.children = items6;
      items5[1] = tmp20(tmp22, obj27);
      obj24.children = items5;
      obj23.children = tmp20(tmp22, obj24);
      tmp21Result4 = tmp21(tmp22, obj23);
    }
    items2[3] = tmp21Result4;
    const items7 = [tmp6.actions];
    const obj30 = { style: null, children: null };
    items7[1] = null != notice && tmp6.actionsWithNotice;
    obj30.style = items7;
    const obj31 = { style: tmp6.buttons, children: null };
    if (!claimed) {
      if (!complete) {
        const obj32 = { size: "lg", grow: true, text: null, disabled: null, onPressDisabled: null, onPress: null };
        const intl12 = tmp(1114).intl;
        obj32.text = intl12.string(tmp(1114).t.bnuYkB);
        obj32.disabled = null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended;
        let tmp23Result4;
        if (isQuestAccessSuspended) {
          tmp23Result4 = tmp23(17357);
        }
        obj32.onPressDisabled = tmp23Result4;
        obj32.onPress = function onPress() {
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
        const items8 = [tmp21(tmp(5845).Button, obj32)];
        const obj33 = {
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
        const intl13 = tmp(1114).intl;
        obj33.text = intl13.string(tmp(1114).t.NO0i5i);
        const obj34 = { color: tmp23(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
        obj33.icon = tmp21(tmp(14013).RefreshIcon, obj34);
        obj33.loading = tmp14;
        if (!tmp14) {
          tmp14 = isQuestAccessSuspended;
        }
        obj33.disabled = tmp14;
        let tmp23Result5;
        if (isQuestAccessSuspended) {
          tmp23Result5 = tmp23(17357);
        }
        const obj35 = { children: null };
        obj33.onPressDisabled = tmp23Result5;
        obj33.onPress = function onPress() {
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
        items8[1] = tmp21(tmp(5845).Button, obj33);
        obj35.children = items8;
        let tmp21Result5 = tmp20(closure_7, obj35);
      }
      obj31.children = tmp21Result5;
      obj30.children = tmp21(tmp22, obj31);
      items2[4] = tmp21(tmp22, obj30);
      obj10.children = items2;
      return tmp20(tmp(7723).BottomSheet, obj10);
    }
    const obj36 = {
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
    obj36.disabled = claimed;
    if (!isClaiming) {
      isClaiming = isLoading;
    }
    obj36.loading = isClaiming;
    obj36.onPress = function onPress() {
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
      tmp23Result6 = tmp23(17357);
    }
    obj36.onPressDisabled = tmp23Result6;
    tmp21Result5 = tmp21(tmp(5845).Button, obj36);
    const tmp29 = null != notice && tmp6.actionsWithNotice;
  } else {
    const intl8 = tmp(1114).intl;
    const t2 = tmp(1114).t;
    intl8.string(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
}
