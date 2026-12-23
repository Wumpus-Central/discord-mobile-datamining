// discord_app/modules/quests/native/QuestJoinServer/QuestJoinServerContent.tsx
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
import openQuestAccessSuspendedBottomSheet from "../openQuestAccessSuspendedBottomSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5396);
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
  obj.content = { paddingHorizontal: nativeDefault.space.PX_24 };
  const obj3 = { paddingHorizontal: nativeDefault.space.PX_24 };
  obj.actions = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    alignItems: "center",
  };
  const obj4 = {
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_24,
    alignItems: "center",
  };
  obj.actionsWithNotice = { paddingTop: nativeDefault.space.PX_16 };
  const obj5 = { paddingTop: nativeDefault.space.PX_16 };
  obj.buttons = { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 };
  const obj6 = { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 };
  obj.notice = {
    marginTop: nativeDefault.space.PX_24,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_12,
  };
  const obj7 = {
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
  const obj8 = { flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 };
  obj.noticeCopy = { flex: 1, gap: nativeDefault.space.PX_4 };
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerContent.tsx");

export default function QuestJoinServerContent(quest) {
  quest = quest.quest;
  const sourceQuestContent = quest.sourceQuestContent;
  let QUEST_BOTTOM_SHEET = quest.questContent;
  if (QUEST_BOTTOM_SHEET === undefined) {
    QUEST_BOTTOM_SHEET = quest(QUEST_BOTTOM_SHEET[5]).QuestContent.QUEST_BOTTOM_SHEET;
  }
  const onNavigateAway = quest.onNavigateAway;
  c4 = undefined;
  complete = undefined;
  fetchGuildProfile = undefined;
  let ref;
  closure_10 = undefined;
  let isQuestAccessSuspended;
  c12 = undefined;
  closure_13 = undefined;
  c14 = undefined;
  let notice;
  const questJoinServer = quest(QUEST_BOTTOM_SHEET[6]).useQuestJoinServer(quest);
  ({ checkState, checkStatus: c4, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  let obj = quest(QUEST_BOTTOM_SHEET[6]);
  const guildProfile1 = quest(QUEST_BOTTOM_SHEET[7]).useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  const tmp8 = fetchGuildProfile();
  const tmp3Result = quest(QUEST_BOTTOM_SHEET[7]);
  const questCreative = quest(QUEST_BOTTOM_SHEET[8]).useQuestCreative(quest);
  ref = onNavigateAway.useRef(null);
  const obj4 = onNavigateAway;
  const tmp3Result8 = quest(QUEST_BOTTOM_SHEET[8]);
  const tmp3Result9 = quest(QUEST_BOTTOM_SHEET[9]);
  ({ onPress, menuButtonRef } = quest(QUEST_BOTTOM_SHEET[9]).useActionSheetPressHandlerWithFocus(
    questCreative,
    "stack",
    { surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, onNavigateAway },
  ));
  const actionSheetPressHandlerWithFocus = quest(QUEST_BOTTOM_SHEET[9]).useActionSheetPressHandlerWithFocus(
    questCreative,
    "stack",
    { surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, onNavigateAway },
  );
  closure_10 = quest(QUEST_BOTTOM_SHEET[10]).useGetQuestImpressionId();
  const tmp3Result10 = quest(QUEST_BOTTOM_SHEET[10]);
  isQuestAccessSuspended = quest(QUEST_BOTTOM_SHEET[11]).useIsQuestAccessSuspended();
  const tmp3Result11 = quest(QUEST_BOTTOM_SHEET[11]);
  const tmp3Result12 = quest(QUEST_BOTTOM_SHEET[12]);
  ({
    claim: c12,
    isClaiming,
    isLoading,
  } = quest(QUEST_BOTTOM_SHEET[12]).useQuestRewardClaimHandler({ quest, sourceQuestContent }));
  const questRewardClaimHandler = quest(QUEST_BOTTOM_SHEET[12]).useQuestRewardClaimHandler({
    quest,
    sourceQuestContent,
  });
  items = [fetchGuildProfile];
  const effect = onNavigateAway.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp15 = "checking" === checkState;
  closure_13 = tmp15;
  const tmp3Result13 = quest(QUEST_BOTTOM_SHEET[11]);
  const hasQuestRewardCodeResult = quest(QUEST_BOTTOM_SHEET[13]).hasQuestRewardCode(quest.config);
  c14 = hasQuestRewardCodeResult;
  let intl = tmp3(tmp4[14]).intl;
  const string = intl.string;
  const t = tmp3(tmp4[14]).t;
  if (claimed) {
    let obj2 = { subtitle: string(t.B2FrZ9), notice: null };
    let obj9 = obj2;
  } else if (complete) {
    let obj3 = { subtitle: string(t["ij5E/5"]), notice: null };
    obj9 = obj3;
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != guildProfile) {
      let intl2 = tmp3(tmp4[14]).intl;
      const obj5 = { serverName: guildProfile.name };
      stringResult = intl2.formatToPlainString(tmp3(tmp4[14]).t.vKzde0, obj5);
    }
    if ("failed" === checkState) {
      const obj6 = { subtitle: null, notice: null };
      const intl5 = tmp3(tmp4[14]).intl;
      obj6.subtitle = intl5.string(tmp3(tmp4[14]).t.pfadrC);
      const intl6 = tmp3(tmp4[14]).intl;
      obj6.notice = intl6.string(tmp3(tmp4[14]).t.PNVeh1);
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: null };
      const intl4 = tmp3(tmp4[14]).intl;
      obj7.notice = intl4.string(tmp3(tmp4[14]).t.pIsD81);
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: null };
      const intl3 = tmp3(tmp4[14]).intl;
      obj8.notice = intl3.string(tmp3(tmp4[14]).t["GP4/M7"]);
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const intl7 = tmp3(tmp4[14]).intl;
  if (!claimed) {
    const items1 = [tmp15, notice, complete, QUEST_BOTTOM_SHEET];
    const effect1 = obj4.useEffect(() => {
      let str = "polite";
      if (obj.isAndroid()) {
        str = "polite";
        if (QUEST_BOTTOM_SHEET === QuestTypes.QuestContent.QUEST_BOTTOM_SHEET) {
          str = "assertive";
        }
      }
      if (closure_13) {
        const AccessibilityAnnouncer3 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl2 = util.intl;
        AccessibilityAnnouncer3.announce(intl2.string(util.t.jZljlZ), str);
      } else if (null != notice) {
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        AccessibilityAnnouncer2.announce(tmp4, str);
      } else if (complete) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer4.AccessibilityAnnouncer;
        const intl = util.intl;
        AccessibilityAnnouncer.announce(intl.string(util.t.IlqtL9), str);
      }
      obj = PlatformUtils;
    }, items1);
    const obj10 = { style: tmp8.header, children: null };
    const obj11 = {
      quest,
      size: "md",
      progress: tmp3Result13.useQuestCompletionDetails(quest).completedRatio,
      withAnimation: false,
      customRingWidth: 4,
    };
    const items2 = [complete(sourceQuestContent(tmp4[21]), obj11), ,];
    const obj12 = { style: tmp8.title, children: null };
    const obj13 = { quest, width: quest.width - 48 - 72 - 24 - 32 };
    const items3 = [complete(sourceQuestContent(tmp4[22]), obj13)];
    const obj14 = { variant: "body-sm/normal", color: "text-subtle", children: obj9.subtitle };
    items3[1] = complete(tmp3(tmp4[23]).Text, obj14);
    obj12.children = items3;
    items2[1] = claimed(c4, obj12);
    const obj15 = { style: tmp8.menu, children: null };
    const obj16 = {
      ref: menuButtonRef,
      size: "sm",
      variant: null,
      accessibilityLabel: null,
      icon: null,
      onPress: null,
    };
    let str3 = "tertiary";
    if (QUEST_BOTTOM_SHEET === tmp3(tmp4[5]).QuestContent.QUEST_BAR_MOBILE) {
      str3 = "icon-only";
    }
    obj16.variant = str3;
    const intl9 = tmp3(tmp4[14]).intl;
    obj16.accessibilityLabel = intl9.string(tmp3(tmp4[14]).t["UKOtz+"]);
    const obj17 = { size: "xs", color: sourceQuestContent(tmp4[4]).colors.INTERACTIVE_TEXT_DEFAULT };
    obj16.icon = complete(tmp3(tmp4[25]).MoreHorizontalIcon, obj17);
    obj16.onPress = onPress;
    obj15.children = complete(tmp3(tmp4[24]).IconButton, obj16);
    items2[2] = complete(c4, obj15);
    obj10.children = items2;
    const items4 = [claimed(c4, obj10), , ,];
    const obj18 = { style: tmp8.content, children: null };
    let tmp24Result = null != guildProfile;
    if (tmp24Result) {
      const obj19 = { profile: guildProfile, joined: null };
      let tmp28 = complete;
      if (!complete) {
        tmp28 = claimed;
      }
      obj19.joined = tmp28;
      tmp24Result = tmp24(tmp25(tmp4[26]), obj19);
      const tmp25Result = tmp25(tmp4[26]);
    }
    obj18.children = tmp24Result;
    items4[1] = complete(c4, obj18);
    let tmp24Result4 = null != notice;
    if (tmp24Result4) {
      const obj20 = { style: tmp8.notice, children: null };
      const obj21 = { style: tmp8.noticeContent, children: null };
      const obj22 = {
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
        children: null,
      };
      const obj23 = {
        size: "custom",
        style: tmp8.noticeIcon,
        color: tmp25(tmp4[4]).colors.ICON_FEEDBACK_INFO,
        accessible: false,
      };
      obj22.children = tmp24(tmp3(tmp4[27]).CircleInformationIcon, obj23);
      const items5 = [tmp24(tmp23, obj22)];
      const obj24 = { style: tmp8.noticeCopy, children: null };
      let tmp24Result3 = "notJoined" === checkState;
      if (tmp24Result3) {
        const obj25 = { variant: "body-md/medium", color: "text-strong", children: null };
        const intl10 = tmp3(tmp4[14]).intl;
        obj25.children = intl10.string(tmp3(tmp4[14]).t.I1oAQ8);
        tmp24Result3 = tmp24(tmp3(tmp4[23]).Text, obj25);
      }
      const items6 = [tmp24Result3];
      const obj26 = { variant: "body-sm/normal", color: "text-subtle", children: notice };
      items6[1] = tmp24(tmp3(tmp4[23]).Text, obj26);
      obj24.children = items6;
      items5[1] = tmp21(tmp23, obj24);
      obj21.children = items5;
      obj20.children = tmp21(tmp23, obj21);
      tmp24Result4 = tmp24(tmp23, obj20);
    }
    items4[2] = tmp24Result4;
    const items7 = [tmp8.actions];
    function openSuspended() {
      const result = openQuestAccessSuspendedBottomSheet.openQuestAccessSuspendedBottomSheetWithOptions({
        onNavigateAway,
      });
    }
    const obj27 = { style: null, children: null };
    items7[1] = null != notice && tmp8.actionsWithNotice;
    obj27.style = items7;
    const obj28 = { style: tmp8.buttons, children: null };
    if (!claimed) {
      if (!complete) {
        const obj29 = { size: "lg", grow: true, text: null, disabled: null, onPressDisabled: null, onPress: null };
        const intl11 = tmp3(tmp4[14]).intl;
        obj29.text = intl11.string(tmp3(tmp4[14]).t.bnuYkB);
        obj29.disabled = null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended;
        let tmp32;
        if (isQuestAccessSuspended) {
          tmp32 = openSuspended;
        }
        obj29.onPressDisabled = tmp32;
        obj29.onPress = function onPress() {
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
              surfaceId: QUEST_BOTTOM_SHEET,
              sourceQuestContent,
              impressionId: closure_10(),
            };
            captureAdUserAction.captureAdUserAction(obj2);
            LinkingDefault.openURL(ACHIEVEMENT_IN_PLATFORM.deepLink);
          }
        };
        const items8 = [tmp24(tmp3(tmp4[28]).Button, obj29)];
        const obj30 = {
          ref,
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
        const intl12 = tmp3(tmp4[14]).intl;
        obj30.text = intl12.string(tmp3(tmp4[14]).t.NO0i5i);
        obj30.icon = tmp25(tmp4[31]);
        obj30.loading = tmp15;
        if (!tmp15) {
          tmp15 = isQuestAccessSuspended;
        }
        obj30.disabled = tmp15;
        let fn;
        if (isQuestAccessSuspended) {
          fn = () =>
            openQuestAccessSuspendedBottomSheet.openQuestAccessSuspendedBottomSheetWithOptions({
              onNavigateAway,
              onClose() {
                return quest(QUEST_BOTTOM_SHEET[32]).setAccessibilityFocus({ ref, delay: 300 });
              },
            });
        }
        const obj31 = { children: null };
        obj30.onPressDisabled = fn;
        obj30.onPress = function onPress() {
          let tmp = closure_13;
          if (!closure_13) {
            tmp = isQuestAccessSuspended;
          }
          if (!tmp) {
            const obj2 = {
              type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
              adCreativeType: AdCreativeType.AdCreativeType.QUEST,
              adCreativeId: quest.id,
              questContentCTA: AnalyticsTypes.QuestContentCTA.DEFIBRILLATOR_IN_PLATFORM_STATUS,
              surfaceId: QUEST_BOTTOM_SHEET,
              sourceQuestContent,
              impressionId: closure_10(),
            };
            captureAdUserAction.captureAdUserAction(obj2);
            _undefined();
          }
        };
        items8[1] = tmp24(tmp3(tmp4[28]).Button, obj30);
        obj31.children = items8;
        let tmp24Result5 = tmp21(tmp22, obj31);
      }
      const obj32 = { children: null };
      obj28.children = tmp24Result5;
      obj27.children = tmp24(tmp23, obj28);
      items4[3] = tmp24(tmp23, obj27);
      obj32.children = items4;
      return tmp21(tmp22, obj32);
    }
    const obj33 = {
      size: "lg",
      grow: true,
      text: tmp18,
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
    obj33.disabled = claimed;
    if (!isClaiming) {
      isClaiming = isLoading;
    }
    obj33.loading = isClaiming;
    obj33.onPress = function onPress() {
      let tmp = isQuestAccessSuspended;
      if (!isQuestAccessSuspended) {
        let tmp2 = claimed;
        if (claimed) {
          tmp2 = !c14;
        }
        tmp = tmp2;
      }
      if (!tmp) {
        const obj2 = {
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.CLAIM_REWARD,
          surfaceId: QUEST_BOTTOM_SHEET,
          sourceQuestContent,
          impressionId: closure_10(),
        };
        captureAdUserAction.captureAdUserAction(obj2);
        _undefined2();
      }
    };
    let tmp34;
    if (isQuestAccessSuspended) {
      tmp34 = openSuspended;
    }
    obj33.onPressDisabled = tmp34;
    tmp24Result5 = tmp24(tmp3(tmp4[28]).Button, obj33);
    const tmp31 = null != notice && tmp8.actionsWithNotice;
  } else {
    const intl8 = tmp3(tmp4[14]).intl;
    const t2 = tmp3(tmp4[14]).t;
    intl8.string(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
}
