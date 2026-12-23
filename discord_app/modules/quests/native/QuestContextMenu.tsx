// === Module 17730: QuestContextMenu ===

// Module 17730 (QuestContextMenu)
import util from "util" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import parseURLDefault from "parseURL" /* 6149 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import AdCreativeType from "AdCreativeType" /* 6278 */;
import CheckmarkLargeIcon2 from "CheckmarkLargeIcon" /* 7045 */;
import _modDef8088 from "module_8088" /* 8088 */;
import IconButton from "IconButton" /* 8273 */;
import QuestUtils from "QuestUtils" /* 9925 */;
import QuestActionCreators from "QuestActionCreators" /* 9931 */;
import captureAdUserAction from "captureAdUserAction" /* 9933 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9945 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 10035 */;
import QuestCopyUtils from "QuestCopyUtils" /* 10054 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 10071 */;
import LinkExternalSmallIcon from "LinkExternalSmallIcon" /* 12970 */;
import _modDef17658 from "module_17658" /* 17658 */;
import QuestDisclosureModalActionCreatorsDefault from "QuestDisclosureModalActionCreators" /* 17686 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import noop from "module_19" /* 19 */;
import QuestStore from "QuestStore" /* 9895 */;

require = fn;
function renderDefaultButton(ref) {
  const obj = { ref: ref.ref };
  const merged = Object.assign(_objectWithoutProperties(ref, closure_3));
  obj.icon = _modDef8088;
  obj.variant = "secondary";
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(util.t.CAgr1w);
  const intl2 = util.intl;
  obj.accessibilityHint = intl2.string(util.t.hd0b7t);
  return jsx(IconButton.IconButton, { ref: ref.ref });
}
let closure_3 = ["ref"];
const LinkingTypes = fn(1071).LinkingTypes;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestContextMenu.tsx");

export default noop.memo(function QuestContextMenu(children) {
  children = children.children;
  if (children === undefined) {
    children = handleResetHasBeenSeenClick;
  }
  const quest = children.quest;
  let flag = children.showShareLink;
  if (flag === undefined) {
    flag = false;
  }
  let additionalItems = children.additionalItems;
  if (additionalItems === undefined) {
    additionalItems = [];
  }
  const sourceQuestContent = children.sourceQuestContent;
  flag = undefined;
  let action;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  let memo;
  let memo1;
  let memo2;
  let shouldShowQuestPreviewOverrides;
  let memo3;
  const buttonRef = quest(sourceQuestContent[8]).useAnimatedRef();
  let obj = quest(sourceQuestContent[8]);
  const questPreviewActions = quest(sourceQuestContent[9]).useQuestPreviewActions(quest.id);
  const handleComplete = questPreviewActions.handleComplete;
  const handleProgress = questPreviewActions.handleProgress;
  const handleResetDismissibilityClick = questPreviewActions.handleResetDismissibilityClick;
  const handleResetStatusClick = questPreviewActions.handleResetStatusClick;
  const handleOverridePreviewClick = questPreviewActions.handleOverridePreviewClick;
  handleResetHasBeenSeenClick = questPreviewActions.handleResetHasBeenSeenClick;
  let obj2 = quest(sourceQuestContent[9]);
  items = [handleResetDismissibilityClick];
  const stateFromStores = quest(sourceQuestContent[10]).useStateFromStores(items, () => handleResetDismissibilityClick.getQuestPreviewOverride(quest(sourceQuestContent[11]).QuestContent.QUEST_BAR_MOBILE), []);
  let obj3 = quest(sourceQuestContent[10]);
  const getQuestImpressionId = quest(sourceQuestContent[12]).useGetQuestImpressionId();
  let obj4 = quest(sourceQuestContent[12]);
  const externalCtaLabel = quest(sourceQuestContent[13]).getExternalCtaLabel(quest);
  if (flag) {
    flag = tmp(tmp2[14]).isShareableQuest(quest.config);
    let tmpResult = tmp(tmp2[14]);
  }
  let items1 = [quest, getQuestImpressionId, sourceQuestContent];
  action = handleProgress.useCallback(() => {
    let isIOSResult = PlatformUtils.isIOS();
    if (isIOSResult) {
      const tmp5 = parseURLDefault;
      isIOSResult = tmp5(QuestCopyUtils.getCtaLink(quest.config)).payload.type === LinkingTypes.INVITE;
      const tmpResult = QuestCopyUtils;
    }
    if (isIOSResult) {
      const result = QuestUtils.dismissOverlayScreens();
      const tmpResult3 = QuestUtils;
    }
    const tmpResult4 = QuestPlatformUtils;
    tmpResult4.openGameLinkDirectly(quest, { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent });
    const obj2 = { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent };
  }, items1);
  let items2 = [flag, quest.id, getQuestImpressionId, sourceQuestContent];
  callback1 = handleProgress.useCallback(() => {
    if (flag) {
      const obj2 = { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_COPY_LINK, impressionId: getQuestImpressionId(), sourceQuestContent };
      QuestCopyUtils.copyShareLink(quest.id, obj2);
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const intl = util.intl;
      AccessibilityAnnouncer.announce(intl.string(util.t["+5kSoW"]));
    }
  }, items2);
  let items3 = [quest, sourceQuestContent, buttonRef];
  callback2 = handleProgress.useCallback(() => {
    const obj2 = { creative: null, isTargetedDisclosure: false, returnRef: null, trackingCtx: null };
    const obj = QuestDisclosureModalActionCreatorsDefault;
    obj2.creative = { type: AdCreativeType.AdCreativeType.QUEST, quest };
    obj2.returnRef = buttonRef;
    const obj3 = { type: AdCreativeType.AdCreativeType.QUEST, quest };
    obj2.trackingCtx = { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent };
    obj.showModal(obj2);
  }, items3);
  const items4 = [quest.id];
  callback3 = handleProgress.useCallback(() => QuestActionCreators.manuallyStartConsoleQuest(quest.id, true), items4);
  const items5 = [quest.id];
  callback4 = handleProgress.useCallback(() => QuestActionCreators.manualStopConsoleQuest(quest.id), items5);
  const items6 = [externalCtaLabel, action, callback2, flag, callback1];
  memo = handleProgress.useMemo(() => {
    items = [{ label: externalCtaLabel, IconComponent: LinkExternalSmallIcon.LinkExternalSmallIcon, action, accessibilityRole: "link" }, ];
    const obj2 = { label: null, action: null, iconSource: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t.GcsZKJ);
    obj2.action = callback2;
    obj2.iconSource = _modDef17658;
    items[1] = obj2;
    if (flag) {
      const obj3 = { label: null, IconComponent: null, action: null };
      const intl2 = util.intl;
      obj3.label = intl2.string(util.t.WqhZss);
      obj3.IconComponent = CopyIcon.CopyIcon;
      obj3.action = callback1;
      const items1 = [obj3];
      let items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items2, 2);
    return items;
  }, items6);
  const items7 = [quest, callback3, callback4];
  memo1 = handleProgress.useMemo(() => {
    if (obj.isConsoleQuest(quest)) {
      const obj2 = { label: null, action: null };
      const intl = util.intl;
      obj2.label = intl.string(util.t["1VnJY9"]);
      obj2.action = callback3;
      items = [obj2, ];
      const obj3 = { label: null, action: null };
      const intl2 = util.intl;
      obj3.label = intl2.string(util.t.NFFOs1);
      obj3.action = callback4;
      items[1] = obj3;
      let items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items7);
  const items8 = [memo1, handleComplete, handleResetDismissibilityClick, handleProgress, handleResetStatusClick, handleResetHasBeenSeenClick, quest.id];
  memo2 = handleProgress.useMemo(() => {
    const obj = { label: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(util.t.LT8Yck);
    obj.action = function action() {
      return handleProgress(0.9 * Math.random() + 0.03);
    };
    items = [obj, , , , , ];
    const obj2 = { label: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(util.t.jQEfRT);
    obj2.action = handleComplete;
    items[1] = obj2;
    const obj3 = { label: null, action: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t.taqkwK);
    obj3.action = handleResetStatusClick;
    items[2] = obj3;
    const obj4 = { label: null, action: null };
    const intl4 = util.intl;
    obj4.label = intl4.string(util.t.JF6W66);
    obj4.action = handleResetDismissibilityClick;
    items[3] = obj4;
    const obj5 = { label: null, action: null };
    const intl5 = util.intl;
    obj5.label = intl5.string(util.t["2noI/e"]);
    obj5.action = handleResetHasBeenSeenClick;
    items[4] = obj5;
    const obj6 = { label: null, action: null };
    const intl6 = util.intl;
    obj6.label = intl6.string(util.t.oisrFi);
    obj6.action = function action() {
      return quest(sourceQuestContent[28]).copy(id.id);
    };
    items[HermesBuiltin.arraySpread(memo1, 5)] = obj6;
    return items;
  }, items8);
  let obj5 = quest(sourceQuestContent[13]);
  shouldShowQuestPreviewOverrides = quest(sourceQuestContent[9]).useShouldShowQuestPreviewOverrides(quest);
  const items9 = [handleOverridePreviewClick, quest.id, ];
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  items9[2] = id;
  memo3 = handleProgress.useMemo(() => {
    const obj = { label: null, action: null, IconComponent: null };
    const intl = util.intl;
    obj.label = intl.string(util.t.UW1Eqt);
    obj.action = function action() {
      return handleOverridePreviewClick(quest(sourceQuestContent[11]).QuestContent.QUEST_BAR_MOBILE);
    };
    let id;
    if (stateFromStores != null) {
      id = stateFromStores.id;
    }
    let CheckmarkLargeIcon;
    if (id === quest.id) {
      CheckmarkLargeIcon = CheckmarkLargeIcon2.CheckmarkLargeIcon;
    }
    obj.IconComponent = CheckmarkLargeIcon;
    return obj;
  }, items9);
  const items10 = [memo, memo2, quest.preview, shouldShowQuestPreviewOverrides, memo3, additionalItems];
  const items11 = [quest.id, getQuestImpressionId, sourceQuestContent];
  const items12 = obj7.useMemo(() => {
    if (null != additionalItems) {
      items = [memo, tmp];
      let items1 = items;
    } else {
      items1 = [memo];
    }
    if (shouldShowQuestPreviewOverrides) {
      const items2 = [memo3];
      items1.push(items2);
    }
    let tmp6 = items1;
    if (quest.preview) {
      const items3 = [];
      items3[HermesBuiltin.arraySpread(items1, 0)] = memo2;
      tmp6 = items3;
    }
    return tmp6;
  }, items10);
  const onOpen = obj7.useCallback(() => {
    const obj = captureAdUserAction;
    obj.captureAdUserAction({ type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: AnalyticsTypes.QuestContentCTA.OPEN_CONTEXT_MENU, surfaceId: QuestTypes.QuestContent.QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() });
  }, items11);
  return handleOverridePreviewClick(quest(sourceQuestContent[32]).ContextMenu, { items: items12, onOpen, buttonRef, triggerOnTap: true, children });
});