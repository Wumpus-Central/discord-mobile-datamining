// discord_app/modules/quests/native/QuestEmbed.native.tsx
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import MetaQuestUtils from "../../device/MetaQuestUtils.android.tsx";
import shared from "../../../design/shared.tsx";
import QuestTypes from "../QuestTypes.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import getEmbedThemeColorsDefault from "../../messages/native/renderer/row_data/embeds/getEmbedThemeColors.tsx";
import AnalyticsActions from "../lib/analytics/AnalyticsActions.tsx";
import QuestDataUtils from "../utils/QuestDataUtils.tsx";
import utils_QuestUtils from "../utils/QuestUtils.tsx";
import QuestTaskUtils from "../utils/QuestTaskUtils.tsx";
import AssetUtils from "../lib/AssetUtils.tsx";
import QuestCopyHooks from "../hooks/QuestCopyHooks.tsx";
import _modDef14914 from "../../../../discord_assets/assets/images/native/quests/quests_embed_mobile_missing-2x.png.js";
import _modDef14915 from "../../../../discord_assets/assets/images/native/quests/quests_embed_mobile_missing-3x.png.js";
import ThemeStore from "../../user_settings/ThemeStore.tsx";
import QuestStore from "../QuestStore.tsx";

require = fn;
const QuestConstants = fn(6103);
({ QuestsExperimentLocations: hasOwnProperty, QuestEmbedFallbackReason: closure_6 } = QuestConstants);
const ThemeTypes = fn(1071).ThemeTypes;
const InviteTypes = fn(5870).InviteTypes;
let obj = { 1: null, 2: { uri: _modDef14914 }, 3: null };
let obj2 = { uri: _modDef14914 };
obj[2] = { uri: _modDef14914 };
let obj3 = { uri: _modDef14914 };
obj[3] = { uri: _modDef14915 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestEmbed.native.tsx");

export function createQuestsEmbed(questId) {
  questId = questId.questId;
  let acceptBlurpleLabelBackgroundColor = dependencyMap;
  ({ theme, currentUser } = questId);
  let acceptLabelGreenColor = getEmbedThemeColorsDefault(theme);
  obj = MetaQuestUtils;
  if (obj.isMetaQuest()) {
    const intl9 = util.intl;
    const intl10 = util.intl;
    let intl11 = intl10.string(util.t.CXEb9p);
    const stringResult = intl9.string(util.t["6LxbQM"]);
    const colors5 = acceptLabelGreenColor.colors;
    const obj2 = {};
    const merged = Object.assign(acceptLabelGreenColor.baseColors);
    obj2.headerColor = colors5.headerColor;
    obj2.titleText = stringResult;
    ({
      titleColor: obj28.titleColor,
      bodyTextColor: obj28.subtitleColor,
      bodyTextColor: obj28.bodyTextColor,
    } = colors5);
    obj2.thumbnailUrl = assetHelpers.getAssetSource(obj).uri;
    obj2.embedCanBeTapped = true;
    obj2.canBeAccepted = true;
    obj2.type = InviteTypes.GUILD;
    const tmpResult = assetHelpers;
    let obj3 = {};
    const tmpResult20 = PlatformUtils;
    const merged1 = Object.assign(obj2);
    if (isAndroidResult) {
      obj3.headerText = null;
      obj3.subtitle = intl11;
      let tmp85 = obj3;
    } else {
      obj3.headerText = undefined;
      obj3.subtitle = intl11;
      tmp85 = obj3;
    }
    obj3 = {};
    const merged2 = Object.assign(tmp85);
    intl11 = util.intl;
    obj3.acceptLabelText = intl11.string(util.t.hvVgAZ);
    acceptBlurpleLabelBackgroundColor = acceptLabelGreenColor.colors.acceptBlurpleLabelBackgroundColor;
    obj3.acceptLabelBackgroundColor = acceptBlurpleLabelBackgroundColor;
    acceptLabelGreenColor = acceptLabelGreenColor.colors.acceptLabelGreenColor;
    obj3.acceptLabelColor = acceptLabelGreenColor;
    isAndroidResult = PlatformUtils.isAndroid();
  } else {
    const result = QuestDataUtils.findQuestOrReplacement(questId, QuestStore.quests, QuestStore.excludedQuests);
    const excludedQuests = QuestStore.excludedQuests;
    value = excludedQuests.get(questId);
    if (null == result) {
      if (QuestStore.isFetchingCurrentQuests) {
        const obj4 = { themeColors: acceptLabelGreenColor };
        ({ bodyText, themeColors } = obj4);
        const colors4 = themeColors.colors;
        const obj6 = {};
        ({ titleText, thumbnailUrl } = obj4);
        const merged3 = Object.assign(themeColors.baseColors);
        obj6.headerColor = colors4.headerColor;
        obj6.titleText = titleText;
        ({
          titleColor: obj24.titleColor,
          bodyTextColor: obj24.subtitleColor,
          bodyTextColor: obj24.bodyTextColor,
        } = colors4);
        obj6.thumbnailUrl = thumbnailUrl;
        obj6.embedCanBeTapped = true;
        obj6.canBeAccepted = true;
        obj6.type = InviteTypes.GUILD;
        const obj7 = {};
        const tmpResult22 = PlatformUtils;
        const merged4 = Object.assign(obj6);
        if (isAndroidResult1) {
          obj7.headerText = null;
          obj7.subtitle = bodyText;
        } else {
          obj7.headerText = undefined;
          obj7.subtitle = bodyText;
        }
        isAndroidResult1 = PlatformUtils.isAndroid();
      }
    }
    if (null == result) {
      if (null == value) {
        const result1 = AnalyticsActions.trackQuestEmbedFallbackViewed(questId, constants2.UNKNOWN_QUEST);
        const intl12 = util.intl;
        const tmpResult23 = AnalyticsActions;
        const intl13 = util.intl;
        const stringResult2 = intl13.string(util.t.Ow5AQI);
        const stringResult1 = intl12.string(util.t["rxf+nx"]);
        const colors6 = acceptLabelGreenColor.colors;
        const obj8 = {};
        const merged5 = Object.assign(acceptLabelGreenColor.baseColors);
        obj8.headerColor = colors6.headerColor;
        obj8.titleText = stringResult1;
        ({
          titleColor: obj38.titleColor,
          bodyTextColor: obj38.subtitleColor,
          bodyTextColor: obj38.bodyTextColor,
        } = colors6);
        obj8.thumbnailUrl = assetHelpers.getAssetSource(obj).uri;
        obj8.embedCanBeTapped = true;
        obj8.canBeAccepted = true;
        obj8.type = InviteTypes.GUILD;
        const tmpResult24 = assetHelpers;
        const obj9 = {};
        const tmpResult25 = PlatformUtils;
        const merged6 = Object.assign(obj8);
        if (isAndroidResult2) {
          obj9.headerText = null;
          obj9.subtitle = stringResult2;
        } else {
          obj9.headerText = undefined;
          obj9.subtitle = stringResult2;
        }
        isAndroidResult2 = PlatformUtils.isAndroid();
      }
      const result2 = AnalyticsActions.trackQuestEmbedFallbackViewed(questId, constants2.EXCLUDED_QUEST);
      const intl7 = util.intl;
      const tmpResult26 = AnalyticsActions;
      const intl8 = util.intl;
      const stringResult4 = intl8.string(util.t.ii4mJo);
      const stringResult3 = intl7.string(util.t.Dd6Daw);
      const colors3 = acceptLabelGreenColor.colors;
      const obj10 = {};
      const merged7 = Object.assign(acceptLabelGreenColor.baseColors);
      obj10.headerColor = colors3.headerColor;
      obj10.titleText = stringResult3;
      ({
        titleColor: obj20.titleColor,
        bodyTextColor: obj20.subtitleColor,
        bodyTextColor: obj20.bodyTextColor,
      } = colors3);
      obj10.thumbnailUrl = assetHelpers.getAssetSource(obj).uri;
      obj10.embedCanBeTapped = true;
      obj10.canBeAccepted = true;
      obj10.type = InviteTypes.GUILD;
      const tmpResult27 = assetHelpers;
      const obj11 = {};
      const tmpResult28 = PlatformUtils;
      const merged8 = Object.assign(obj10);
      if (isAndroidResult3) {
        obj11.headerText = null;
        obj11.subtitle = stringResult4;
      } else {
        obj11.headerText = undefined;
        obj11.subtitle = stringResult4;
      }
      isAndroidResult3 = PlatformUtils.isAndroid();
    } else {
      if (tmpResult29.isShareableQuest(result.config)) {
        const userStatus = result.userStatus;
        let enrolledAt;
        if (userStatus != null) {
          enrolledAt = userStatus.enrolledAt;
        }
        const _Date = Date;
        const date = new Date();
        const tmp25 = result.config.expiresAt < date.toISOString();
        const tmp20 = null != enrolledAt;
        const tmpResult30 = shared;
        const intl3 = util.intl;
        const obj12 = { questName: result.config.messages.questName };
        const gamePublisher = result.config.messages.gamePublisher;
        const _Date2 = Date;
        const tmp28 = shared.isThemeDark(ThemeStore.getState().theme) ? ThemeTypes.DARK : ThemeTypes.LIGHT;
        const tmp29 = null != QuestStore.questEnrollmentBlockedUntil;
        const date1 = new Date();
        if (result.config.expiresAt < date1.toISOString()) {
          const intl4 = util.intl;
          const obj13 = { questName: result.config.messages.questName };
          let formatToPlainStringResult1 = intl4.formatToPlainString(util.t["ge+AJp"], obj13);
        } else {
          const questTaskDetails = QuestTaskUtils.getQuestTaskDetails(result);
          const tmpResult31 = QuestTaskUtils;
          const thirdPartyTaskDetails = QuestTaskUtils.getThirdPartyTaskDetails(result);
          const tmpResult32 = QuestTaskUtils;
          const obj15 = {
            quest: result,
            taskDetails: questTaskDetails,
            location: constants.EMBED_MOBILE,
            sourceQuestContent: QuestTypes.QuestContent.QUEST_EMBED_MOBILE,
            thirdPartyTaskDetails,
            withoutMarkdown: true,
            currentUser,
          };
          formatToPlainStringResult1 = QuestCopyHooks.getQuestsInstructionsToWinReward(obj15);
          const tmpResult33 = QuestCopyHooks;
        }
        const formatToPlainStringResult = intl3.formatToPlainString(util.t.EAYZAr, obj12);
        const colors2 = acceptLabelGreenColor.colors;
        const obj16 = {};
        const merged9 = Object.assign(acceptLabelGreenColor.baseColors);
        obj16.headerColor = colors2.headerColor;
        obj16.titleText = formatToPlainStringResult;
        ({
          titleColor: obj14.titleColor,
          bodyTextColor: obj14.subtitleColor,
          bodyTextColor: obj14.bodyTextColor,
        } = colors2);
        obj16.thumbnailUrl = AssetUtils.getQuestAsset(result, AssetUtils.QuestAssetType.GAME_TILE, tmp28).url;
        obj16.embedCanBeTapped = true;
        obj16.canBeAccepted = true;
        obj16.type = InviteTypes.GUILD;
        const tmpResult34 = AssetUtils;
        const obj17 = {};
        const tmpResult35 = PlatformUtils;
        const merged10 = Object.assign(obj16);
        if (isAndroidResult4) {
          obj17.headerText = null;
          obj17.subtitle = formatToPlainStringResult1;
          let tmp43 = obj17;
        } else {
          obj17.headerText = undefined;
          obj17.subtitle = formatToPlainStringResult1;
          tmp43 = obj17;
        }
        const obj18 = {};
        const merged11 = Object.assign(tmp43);
        if (!tmp20) {
          if (!tmp25) {
            const intl5 = util.intl;
            const string = intl5.string;
            const t = util.t;
            if (tmp29) {
              let stringResult5 = string(t["th2+0j"]);
            } else {
              stringResult5 = string(t.kUQLMJ);
            }
            obj18.acceptLabelText = stringResult5;
            obj18.acceptLabelBackgroundColor = acceptLabelGreenColor.colors.acceptBlurpleLabelBackgroundColor;
            obj18.acceptLabelColor = acceptLabelGreenColor.colors.acceptLabelGreenColor;
            obj18.thumbnailCornerRadius = 8;
          }
        }
        const intl6 = util.intl;
        const string2 = intl6.string;
        let hvVgAZ = util.t;
        if (tmp25) {
          hvVgAZ = hvVgAZ.hvVgAZ;
          let string2Result = string2(hvVgAZ);
        } else {
          string2Result = string2(hvVgAZ["th2+0j"]);
        }
        isAndroidResult4 = PlatformUtils.isAndroid();
      } else {
        const result3 = AnalyticsActions.trackQuestEmbedFallbackViewed(questId, constants2.NOT_SHAREABLE_QUEST);
        const intl = util.intl;
        const tmpResult36 = AnalyticsActions;
        const intl2 = util.intl;
        const stringResult7 = intl2.string(util.t.NXrP3N);
        const stringResult6 = intl.string(util.t.Dd6Daw);
        colors = acceptLabelGreenColor.colors;
        const obj19 = {};
        const merged12 = Object.assign(acceptLabelGreenColor.baseColors);
        obj19.headerColor = colors.headerColor;
        obj19.titleText = stringResult6;
        ({
          titleColor: obj5.titleColor,
          bodyTextColor: obj5.subtitleColor,
          bodyTextColor: obj5.bodyTextColor,
        } = colors);
        obj19.thumbnailUrl = assetHelpers.getAssetSource(obj).uri;
        obj19.embedCanBeTapped = true;
        obj19.canBeAccepted = true;
        obj19.type = InviteTypes.GUILD;
        const tmpResult37 = assetHelpers;
        const obj21 = {};
        const tmpResult38 = PlatformUtils;
        const merged13 = Object.assign(obj19);
        if (isAndroidResult5) {
          obj21.headerText = null;
          obj21.subtitle = stringResult7;
          let tmp18 = obj21;
        } else {
          obj21.headerText = undefined;
          obj21.subtitle = stringResult7;
          tmp18 = obj21;
        }
        return tmp18;
      }
      tmpResult29 = utils_QuestUtils;
    }
    const tmpResult21 = QuestDataUtils;
  }
}
