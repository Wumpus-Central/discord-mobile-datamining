// discord_app/modules/quests/native/QuestDock/QuestDockContextMenuActionSheet.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import QuestUtils from "../QuestUtils.native.tsx";
import QuestActionCreators from "../../QuestActionCreators.tsx";
import captureAdUserAction from "../../../ads/analytics/captureAdUserAction.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import captureAdUserActionTypes from "../../../ads/analytics/captureAdUserActionTypes.tsx";
import QuestCopyUtils from "../../utils/QuestCopyUtils.tsx";
import QuestPlatformUtils from "../../utils/QuestPlatformUtils.tsx";
import QuestDisclosureModalActionCreatorsDefault from "../QuestDisclosureModal/QuestDisclosureModalActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function closeQuestSheets() {
  ActionSheetActionCreatorsDefault.hideActionSheet("QuestDockContextMenuActionSheet");
  ActionSheetActionCreatorsDefault.hideActionSheet("QuestBottomSheet");
}
function QuestDockPreviewTools(quest) {
  quest = quest.quest;
  c1 = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  const questPreviewActions = quest(9814).useQuestPreviewActions(quest.id);
  ({
    handleComplete: c1,
    handleProgress: c2,
    handleResetDismissibilityClick: c3,
    handleResetStatusClick: c4,
  } = questPreviewActions);
  let obj2 = { title: null, hasIcons: true, children: null };
  const intl = quest(1114).intl;
  obj2.title = intl.string(quest(1114).t["Ape+mm"]);
  let obj3 = { icon: null, label: null, onPress: null };
  let obj = quest(9814);
  obj3.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(9530).TrophyIcon });
  const obj5 = { text: null };
  const intl2 = quest(1114).intl;
  obj5.text = intl2.string(quest(1114).t.jQEfRT);
  obj3.label = closure_6(quest(8325).FormLabel, obj5);
  obj3.onPress = function onPress() {
    _undefined();
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items = [closure_6(quest(7781).ActionSheetRow, obj3), , , , , ,];
  const obj6 = { icon: null, label: null, onPress: null };
  let obj4 = { IconComponent: quest(9530).TrophyIcon };
  obj6.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(17345).RedoIcon });
  const obj8 = { text: null };
  const intl3 = quest(1114).intl;
  obj8.text = intl3.string(quest(1114).t.cKSLr4);
  obj6.label = closure_6(quest(8325).FormLabel, obj8);
  obj6.onPress = function onPress() {
    _undefined2(0.9 * Math.random() + 0.03);
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items[1] = closure_6(quest(7781).ActionSheetRow, obj6);
  const obj9 = { icon: null, label: null, onPress: null };
  const obj7 = { IconComponent: quest(17345).RedoIcon };
  obj9.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(17347).UndoIcon });
  const obj11 = { text: null };
  const intl4 = quest(1114).intl;
  obj11.text = intl4.string(quest(1114).t.taqkwK);
  obj9.label = closure_6(quest(8325).FormLabel, obj11);
  obj9.onPress = function onPress() {
    _undefined4();
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items[2] = closure_6(quest(7781).ActionSheetRow, obj9);
  const obj12 = { icon: null, label: null, onPress: null };
  const obj10 = { IconComponent: quest(17347).UndoIcon };
  obj12.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(17349).UnsendIcon });
  const obj14 = { text: null };
  const intl5 = quest(1114).intl;
  obj14.text = intl5.string(quest(1114).t.JF6W66);
  obj12.label = closure_6(quest(8325).FormLabel, obj14);
  obj12.onPress = function onPress() {
    _undefined3();
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items[3] = closure_6(quest(7781).ActionSheetRow, obj12);
  const obj15 = { icon: null, label: null, onPress: null };
  const obj13 = { IconComponent: quest(17349).UnsendIcon };
  obj15.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(7056).EyeIcon });
  const obj17 = { text: null };
  const intl6 = quest(1114).intl;
  obj17.text = intl6.string(quest(1114).t["lL6/zF"]);
  obj15.label = closure_6(quest(8325).FormLabel, obj17);
  obj15.onPress = function onPress() {
    items = [quest.id];
    QuestActionCreators.markAdContentUnseen(AdCreativeType.AdCreativeType.QUEST, items);
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items[4] = closure_6(quest(7781).ActionSheetRow, obj15);
  const obj18 = { icon: null, label: null, onPress: null };
  const obj16 = { IconComponent: quest(7056).EyeIcon };
  obj18.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(7056).EyeIcon });
  const obj20 = { text: null };
  const intl7 = quest(1114).intl;
  obj20.text = intl7.string(quest(1114).t.tx5Ax5);
  obj18.label = closure_6(quest(8325).FormLabel, obj20);
  obj18.onPress = function onPress() {
    const obj2 = { screen: UserSettingsSections.QUEST_PREVIEW_TOOL_2, params: { questId: quest.id } };
    openUserSettings.openUserSettings(obj2);
    const obj3 = { questId: quest.id };
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestDockContextMenuActionSheet");
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestBottomSheet");
  };
  items[5] = closure_6(quest(7781).ActionSheetRow, obj18);
  const obj21 = { icon: null, label: null, onPress: null };
  const obj19 = { IconComponent: quest(7056).EyeIcon };
  obj21.icon = closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(6040).CopyIcon });
  const obj23 = { text: null };
  const intl8 = quest(1114).intl;
  obj23.text = intl8.string(quest(1114).t.oisrFi);
  obj21.label = closure_6(quest(8325).FormLabel, obj23);
  obj21.onPress = function onPress() {
    ClipboardUtils.copy(quest.id);
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  items[6] = closure_6(quest(7781).ActionSheetRow, obj21);
  obj2.children = items;
  return closure_7(quest(7781).ActionSheetRow.Group, obj2);
}
function QuestDockShareRow(quest) {
  quest = quest.quest;
  let obj = {
    icon: closure_6(quest(7781).ActionSheetRow.Icon, { IconComponent: quest(6040).CopyIcon }),
    label: null,
    onPress: null,
  };
  const obj3 = { text: null };
  const intl = quest(1114).intl;
  obj3.text = intl.string(quest(1114).t.WqhZss);
  obj.label = closure_6(quest(8325).FormLabel, obj3);
  obj.onPress = function onPress() {
    const obj = QuestCopyUtils;
    obj.copyShareLink(quest.id, {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_COPY_LINK,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    });
    const obj2 = {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_COPY_LINK,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    };
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  return closure_6(quest(7781).ActionSheetRow, obj);
}
function QuestDockDisclosureRow(creative) {
  creative = creative.creative;
  let obj = {
    icon: closure_6(creative(7781).ActionSheetRow.Icon, { IconComponent: creative(10544).CircleQuestionIcon }),
    label: null,
    onPress: null,
  };
  let obj3 = { text: null };
  const intl = creative(1114).intl;
  obj3.text = intl.string(creative(1114).t.GcsZKJ);
  obj.label = closure_6(creative(8325).FormLabel, obj3);
  obj.onPress = function onPress() {
    const obj2 = { creative, isTargetedDisclosure: true, trackingCtx: null };
    const obj = QuestDisclosureModalActionCreatorsDefault;
    obj2.trackingCtx = {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    };
    obj.showModal(obj2);
    const obj3 = {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    };
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestDockContextMenuActionSheet");
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestBottomSheet");
  };
  return closure_6(creative(7781).ActionSheetRow, obj);
}
const QuestsExperimentLocations = fn(6176).QuestsExperimentLocations;
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockContextMenuActionSheet.tsx");

export default function QuestDockContextMenuActionSheet(creative) {
  creative = creative.creative;
  let obj3;
  function trackInternalClick(CONTEXT_MENU_HIDE_CONTENT) {
    const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL };
    const merged = Object.assign(closure_1);
    obj2.questContentCTA = CONTEXT_MENU_HIDE_CONTENT;
    obj2.surfaceId = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
    obj2.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
    captureAdUserAction.captureAdUserAction(obj2);
  }
  importDefault = creative(obj3[6]).getCreativeAnalyticsParams(creative);
  const QuestHomeBountiesFeatureGateExperiment = creative(obj3[7]).QuestHomeBountiesFeatureGateExperiment;
  const tmp3 =
    creative.type !== creative(obj3[8]).AdCreativeType.QUEST &&
    !QuestHomeBountiesFeatureGateExperiment.useConfig({ location: QuestsExperimentLocations.QUESTS_BAR_MOBILE })
      .enabled;
  let type = creative.type;
  if (creative(obj3[8]).AdCreativeType.QUEST === type) {
    let buttonLabel = tmp(tmp2[9]).getExternalCtaLabel(creative.quest);
    const intl2 = tmp(tmp2[10]).intl;
    let stringResult = intl2.string(tmp(tmp2[10]).t.LLLLPD);
    let tmpResult = tmp(tmp2[9]);
  } else if (tmp(tmp2[8]).AdCreativeType.BOUNTY === type) {
    buttonLabel = creative.bounty.cta.buttonLabel;
    const intl = tmp(tmp2[10]).intl;
    stringResult = intl.string(tmp(tmp2[10]).t.QUe9zz);
  } else if (tmp(tmp2[8]).AdCreativeType.PLAYABLE === type) {
    buttonLabel = creative.playable.cta.buttonLabel;
    const intl5 = tmp(tmp2[10]).intl;
    stringResult = intl5.string(tmp(tmp2[10]).t.QUe9zz);
  }
  obj3 = {
    content: tmp(tmp2[11]).QuestContent.QUEST_BAR_MOBILE,
    ctaContent: tmp(tmp2[12]).QuestContentCTA.CONTEXT_MENU_OPEN_GAME_LINK,
    impressionId: creative.impressionId,
    sourceQuestContent: tmp(tmp2[11]).QuestContent.QUEST_BAR_MOBILE,
  };
  let obj4 = { icon: null, label: null, onPress: null };
  let obj = creative(obj3[6]);
  let obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  obj4.icon = closure_6(creative(obj3[15]).ActionSheetRow.Icon, {
    IconComponent: creative(obj3[16]).LinkExternalMediumIcon,
  });
  obj4.label = closure_6(creative(obj3[17]).FormLabel, { text: buttonLabel });
  obj4.onPress = function onPress() {
    const type = creative.type;
    if (AdCreativeType.AdCreativeType.QUEST === type) {
      QuestPlatformUtils.openGameLinkDirectly(creative.quest, obj3);
      const tmp2Result = QuestPlatformUtils;
    } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
      const obj = {
        adContentId: creative.bounty.id,
        adCreativeType: AdCreativeType.AdCreativeType.BOUNTY,
        cta: creative.bounty.cta,
      };
      const result = QuestPlatformUtils.openAdGameLinkDirectly(obj, obj3);
      const tmp2Result3 = QuestPlatformUtils;
    } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
      const obj2 = {
        adContentId: creative.playable.id,
        adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE,
        cta: creative.playable.cta,
      };
      const result1 = QuestPlatformUtils.openAdGameLinkDirectly(obj2, obj3);
      const tmp2Result4 = QuestPlatformUtils;
    }
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestDockContextMenuActionSheet");
    ActionSheetActionCreatorsDefault.hideActionSheet("QuestBottomSheet");
  };
  let obj5 = { IconComponent: creative(obj3[16]).LinkExternalMediumIcon };
  items = [closure_6(creative(obj3[15]).ActionSheetRow, obj4)];
  let tmp5Result = null;
  if (creative.type === creative(obj3[8]).AdCreativeType.QUEST) {
    tmp5Result = null;
    if (tmpResult2.isShareableQuest(creative.quest.config)) {
      let obj6 = { quest: creative.quest };
      tmp5Result = closure_6(QuestDockShareRow, obj6);
    }
    tmpResult2 = tmp(tmp2[20]);
  }
  items[1] = tmp5Result;
  const children = [closure_7(creative(obj3[15]).ActionSheetRow.Group, { hasIcons: true, children: items }), ,];
  let tmp5Result3 = null;
  if (!tmp3) {
    let obj7 = { icon: null, label: null, onPress: null };
    let obj8 = { IconComponent: require("WreathIcon") };
    obj7.icon = closure_6(tmp(tmp2[15]).ActionSheetRow.Icon, obj8);
    let obj9 = { text: stringResult };
    obj7.label = closure_6(tmp(tmp2[17]).FormLabel, obj9);
    obj7.onPress = function onPress() {
      const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL };
      const merged = Object.assign(closure_1);
      obj2.questContentCTA = AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_LEARN_MORE;
      obj2.surfaceId = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
      obj2.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
      captureAdUserAction.captureAdUserAction(obj2);
      const type = creative.type;
      if (AdCreativeType.AdCreativeType.QUEST === type) {
        obj3 = { scrollToQuestId: creative.quest.id, fromContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
        QuestUtils.openQuestHome(obj3);
        const tmpResult = QuestUtils;
      } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
        const obj4 = { fromContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
        QuestUtils.openQuestHome(obj4);
        const tmpResult2 = QuestUtils;
      }
      ActionSheetActionCreatorsDefault.hideActionSheet("QuestDockContextMenuActionSheet");
      ActionSheetActionCreatorsDefault.hideActionSheet("QuestBottomSheet");
    };
    tmp5Result3 = closure_6(tmp(tmp2[15]).ActionSheetRow, obj7);
  }
  const items2 = [tmp5Result3, closure_6(QuestDockDisclosureRow, { creative })];
  const obj10 = { icon: null, label: null, subLabel: null, onPress: null };
  const tmp6 = closure_6(creative(obj3[15]).ActionSheetRow, obj4);
  obj10.icon = closure_6(creative(obj3[15]).ActionSheetRow.Icon, { IconComponent: creative(obj3[23]).XSmallIcon });
  const obj12 = { text: null };
  const intl3 = tmp(tmp2[10]).intl;
  obj12.text = intl3.string(creative(obj3[10]).t.NN79E9);
  obj10.label = closure_6(creative(obj3[17]).FormLabel, obj12);
  let stringResult1;
  if (!tmp3) {
    const intl4 = tmp(tmp2[10]).intl;
    stringResult1 = intl4.string(tmp(tmp2[10]).t.V6htN5);
  }
  const obj13 = { hasIcons: true, children: null };
  obj10.subLabel = stringResult1;
  obj10.onPress = trackInternalClick(function* () {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        dependencyMap = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            trackInternalClick(tmp2(9831).QuestContentCTA.CONTEXT_MENU_HIDE_CONTENT);
            const type = creative.type;
            if (tmp2(6183).AdCreativeType.QUEST === type) {
              const obj6 = tmp2(9817);
              closeQuestSheets();
              c1 = 1;
              dependencyMap = 1;
              const obj7 = {
                value: tmp2(9817).dismissQuestContent(creative.quest.id, tmp2(6179).QuestContent.QUEST_BAR_MOBILE),
                done: false,
              };
              return obj7;
            } else {
              if (tmp2(6183).AdCreativeType.BOUNTY !== type) {
                if (tmp2(6183).AdCreativeType.PLAYABLE !== type) {
                  dependencyMap = 3;
                }
              }
              const obj4 = tmp2(14692);
              closeQuestSheets();
              c1 = 2;
              dependencyMap = 1;
              const obj8 = {
                value: tmp2(14692).dismissAdContent(closure_1, tmp2(6179).QuestContent.QUEST_BAR_MOBILE),
                done: false,
              };
              return obj8;
            }
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 !== 2) {
            const result = tmp2(17344).displayQuestDismissalToast();
            const obj2 = tmp2(17344);
          }
        } else if (arg0 === 1) {
          dependencyMap = 3;
          throw value;
        } else if (arg0 === 2) {
          dependencyMap = 3;
          const obj = { value, done: true };
          return obj;
        }
        dependencyMap = 3;
        const obj9 = { value, done: true };
        return obj9;
      } catch (tmp27) {
        dependencyMap = tmp;
        throw tmp27;
      }
    }
  });
  items2[2] = closure_6(creative(obj3[15]).ActionSheetRow, obj10);
  obj13.children = items2;
  children[1] = closure_7(creative(obj3[15]).ActionSheetRow.Group, obj13);
  let tmp5Result4 = null;
  if (creative.type === creative(obj3[8]).AdCreativeType.QUEST) {
    tmp5Result4 = null;
    if (creative.quest.preview) {
      const obj14 = { quest: creative.quest };
      tmp5Result4 = closure_6(QuestDockPreviewTools, obj14);
    }
  }
  children[2] = tmp5Result4;
  return closure_7(creative(obj3[19]).ActionSheet, { children });
}
