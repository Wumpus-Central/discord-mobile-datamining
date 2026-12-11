// discord_app/modules/quests/utils/QuestDataUtils.tsx
import SentryUtilsDefault from "../../../utils/SentryUtils.native.tsx";
import FlagUtils from "../../../../discord_common/js/shared/utils/FlagUtils.tsx";
import QuestTypes from "../QuestTypes.tsx";
import AdCreativeType from "../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import QuestExpirationUtils from "QuestExpirationUtils.tsx";
import AdDecisionUtils from "../../ads/utils/AdDecisionUtils.tsx";
import AdDeliveryStore from "../../ads/AdDeliveryStore.tsx";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import BountyStore from "../BountyStore.tsx";
import QuestStore from "../QuestStore.tsx";

require = fn;
function getQuestDeliveryDataForPlacement(QUEST_HOME_BANNER_DESKTOP, item) {
  _require = item;
  let tmp = null;
  if (set1.has(QUEST_HOME_BANNER_DESKTOP)) {
    tmp = null;
    if (null != item) {
      const adDecisionByPlacementAndAdCreativeId = BountyStore.getAdDecisionByPlacementAndAdCreativeId(
        QUEST_HOME_BANNER_DESKTOP,
        item,
      );
      let tmp4 = null;
      if (null != adDecisionByPlacementAndAdCreativeId) {
        const obj9 = {
          questId: require("AdDecisionUtils").getDeliveredQuestId(adDecisionByPlacementAndAdCreativeId.creative),
          adCreativeId: null,
          adDecisionData: null,
          adContext: null,
          metadataSealed: null,
          trafficMetadataSealed: null,
          provenanceMetadataSealed: null,
        };
        const obj3 = require("AdDecisionUtils");
        obj9.adCreativeId = require("AdDecisionUtils").getDeliveredAdCreativeId(
          adDecisionByPlacementAndAdCreativeId.creative,
        );
        ({
          adDecisionData: obj2.adDecisionData,
          adContext: obj2.adContext,
          metadataSealed: obj2.metadataSealed,
          trafficMetadataSealed: obj2.trafficMetadataSealed,
          provenanceMetadataSealed: obj2.provenanceMetadataSealed,
        } = adDecisionByPlacementAndAdCreativeId);
        tmp4 = obj9;
        const obj4 = require("AdDecisionUtils");
      }
      tmp = tmp4;
    }
  }
  if (null != tmp) {
    return tmp;
  } else {
    const adDecisionsForPlacement = AdDeliveryStore.getAdDecisionsForPlacement(QUEST_HOME_BANNER_DESKTOP);
    if (set1.has(QUEST_HOME_BANNER_DESKTOP)) {
      let found = adDecisionsForPlacement.find((creative) => {
        creative = creative.creative;
        let type;
        if (creative != null) {
          type = creative.type;
        }
        let tmp2 = type === AdCreativeType.AdCreativeType.BOUNTY;
        if (tmp2) {
          tmp2 = creative.creative.bounty.id === closure_0;
        }
        return tmp2;
      });
    } else {
      found = adDecisionsForPlacement[0];
    }
    let tmp8 = null;
    if (null != found) {
      const obj10 = {
        questId: require("AdDecisionUtils").getDeliveredQuestId(found.creative),
        adCreativeId: null,
        adDecisionData: null,
        adContext: null,
        metadataSealed: null,
        trafficMetadataSealed: null,
        provenanceMetadataSealed: null,
      };
      const obj6 = require("AdDecisionUtils");
      obj10.adCreativeId = require("AdDecisionUtils").getDeliveredAdCreativeId(found.creative);
      ({
        adDecisionData: obj5.adDecisionData,
        adContext: obj5.adContext,
        metadataSealed: obj5.metadataSealed,
        trafficMetadataSealed: obj5.trafficMetadataSealed,
        provenanceMetadataSealed: obj5.provenanceMetadataSealed,
      } = found);
      tmp8 = obj10;
      const obj7 = require("AdDecisionUtils");
    }
    return tmp8;
  }
}
const QuestConstants = fn(6106);
({
  DismissibleQuestContentFlags: metroImportDefault,
  BILLABLE_PLACEMENTS: closure_8,
  NON_BILLABLE_CREATIVE_TYPES: closure_9,
  EMPTY_AD_DECISION_DATA: closure_10,
} = QuestConstants);
let c11 = 2592000000;
let obj = {};
obj[fn(6109).QuestContent.QUEST_BAR] = fn(6109).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
obj[fn(6109).QuestContent.QUEST_BAR_V2] = fn(6109).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
obj[fn(6109).QuestContent.QUEST_BAR_MOBILE] = fn(6109).AdPlacement.MOBILE_HOME_DOCK_AREA;
obj[fn(6109).QuestContent.QUEST_HOME_HERO] = fn(6109).AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[fn(6109).QuestContent.QUEST_HOME_HERO_SHELF] = fn(6109).AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[fn(6109).QuestContent.QUEST_HOME_HERO_BANNER] = fn(6109).AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[fn(6109).QuestContent.VIDEO_MODAL_MOBILE] = fn(6109).AdPlacement.VIDEO_MODAL_MOBILE;
let items = [fn(6109).QuestContent.QUEST_HOME_HERO_SHELF];
const set = new Set(items);
const items1 = [fn(6109).AdPlacement.VIDEO_MODAL_MOBILE];
const set1 = new Set(items1);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/utils/QuestDataUtils.tsx");

export const THIRTY_DAYS_MS = 2592000000;
export function earnedDecisionIsValid(value) {
  let tmp = null != value;
  if (tmp) {
    const _Date = Date;
    const sum = value.fetchedAt + value.ttlMillis;
    tmp = sum >= Date.now();
  }
  return tmp;
}
export function findQuestOrReplacement(questId, quests, excludedQuests) {
  let map = quests;
  if (Array.isArray(quests)) {
    const _Map = Map;
    map = new Map(
      quests.map((id) => {
        items = [id.id, id];
        return items;
      }),
    );
  }
  let map1 = excludedQuests;
  if (Array.isArray(excludedQuests)) {
    const _Map2 = Map;
    map1 = new Map(
      excludedQuests.map((id) => {
        items = [id.id, id];
        return items;
      }),
    );
  }
  value = map.get(questId);
  if (null != value) {
    return value;
  } else {
    const value3 = map1.get(questId);
    let replacementId;
    if (value3 != null) {
      replacementId = value3.replacementId;
    }
    let value4;
    if (null != replacementId) {
      value4 = map.get(replacementId);
    }
    return value4;
  }
}
export function isDismissible(content) {
  const keys = Object.keys(metroImportDefault);
  return keys.includes(QuestTypes.QuestContent[content]);
}
export function isDismissed(dismissedQuestContent, ACTIVITY_PANEL) {
  const keys = Object.keys(metroImportDefault);
  if (keys.includes(QuestTypes.QuestContent[ACTIVITY_PANEL])) {
    return FlagUtils.hasFlag(
      dismissedQuestContent.dismissedQuestContent,
      metroImportDefault[QuestTypes.QuestContent[ACTIVITY_PANEL]],
    );
  } else {
    return false;
  }
}
export function getIsQuestExpiredButWithinThirtyDayLookback(quest) {
  if (obj.isQuestExpired(quest)) {
    const _Date = Date;
    const _Date2 = Date;
    const diff = Date.now() - c11;
    const date = new Date(quest.config.expiresAt);
    return null != quest.config.expiresAt && date.valueOf() > diff;
  } else {
    return false;
  }
  obj = QuestExpirationUtils;
}
export function hasUnclaimedReward(userStatus) {
  return null != userStatus && null != userStatus.completedAt && null == userStatus.claimedAt;
}
export function getQuestFormattedDate(expiresAtPremium) {
  obj = arg1;
  if (arg1 === undefined) {
    obj = { dateStyle: "short" };
  }
  let str = "";
  if (null != expiresAtPremium) {
    const _Date = Date;
    const date = new Date(expiresAtPremium);
    str = date.toLocaleDateString(LocaleStore.locale, obj);
  }
  return str;
}
export function getQuestPlacementFromQuestContent(questContent) {
  return obj[questContent];
}
export function isBillableQuestContent(questContent, adCreativeType) {
  if (null != adCreativeType) {
    if (set2.has(adCreativeType)) {
      return false;
    }
  }
  if (adCreativeType === AdCreativeType.AdCreativeType.QUEST) {
    if (set.has(questContent)) {
      return false;
    }
  }
  let hasItem = null != tmp3;
  if (hasItem) {
    hasItem = set.has(tmp3);
  }
  return hasItem;
}
export function isBountyQuestHomePlacement(arg0) {
  return set1.has(arg0);
}
export function getBountyByPlacementAndId(questPlacementFromQuestContent, bountyId) {
  if (set1.has(questPlacementFromQuestContent)) {
    const adDecisionByPlacementAndAdCreativeId = BountyStore.getAdDecisionByPlacementAndAdCreativeId(
      questPlacementFromQuestContent,
      bountyId,
    );
    let creative;
    if (adDecisionByPlacementAndAdCreativeId != null) {
      creative = adDecisionByPlacementAndAdCreativeId.creative;
    }
    if (creative == null) {
      creative = null;
    }
    const deliveredBounty = AdDecisionUtils.getDeliveredBounty(creative);
    if (null != deliveredBounty) {
      return deliveredBounty;
    }
  }
  const first = AdDeliveryStore.getAdDecisionsForPlacement(questPlacementFromQuestContent)[0];
  let creative1;
  if (first != null) {
    creative1 = first.creative;
  }
  if (creative1 == null) {
    creative1 = null;
  }
  const deliveredBounty1 = AdDecisionUtils.getDeliveredBounty(creative1);
  let tmp11 = null;
  if (null != deliveredBounty1) {
    tmp11 = null;
    if (deliveredBounty1.id === bountyId) {
      tmp11 = deliveredBounty1;
    }
  }
  return tmp11;
}
export function getAdDecisionData(adCreativeId, questContent) {
  if (null == obj[questContent]) {
    return refs;
  } else {
    obj = getQuestDeliveryDataForPlacement(tmp, adCreativeId);
    if (obj == null) {
      obj = {};
    }
    const adDecisionData = obj.adDecisionData;
    if (null == adDecisionData) {
      let tmp6 = refs;
    } else {
      tmp6 = adDecisionData;
      if (tmp4 !== adCreativeId) {
        tmp6 = adDecisionData;
        if (tmp5 !== adCreativeId) {
          tmp6 = adDecisionData;
        }
      }
    }
    return tmp6;
  }
}
export function getAdMetadataSealed(sourceQuestContent, adCreativeId) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(tmp, adCreativeId);
    let metadataSealed;
    if (tmp4 != null) {
      metadataSealed = tmp4.metadataSealed;
    }
    return metadataSealed;
  }
}
export function getAdProvenanceMetadataSealed(sourceQuestContent, item) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(tmp, item);
    let prop;
    if (tmp4 != null) {
      prop = tmp4.provenanceMetadataSealed;
    }
    return prop;
  }
}
export function getAdTrafficMetadataSealed(sourceQuestContent, adCreativeId, adContentId) {
  if (null != obj[sourceQuestContent]) {
    obj = getQuestDeliveryDataForPlacement(tmp, adContentId);
    if (obj == null) {
      obj = {};
    }
    const trafficMetadataSealed = obj.trafficMetadataSealed;
    if (null != trafficMetadataSealed) {
      return trafficMetadataSealed;
    }
  }
  if (null != adCreativeId) {
    const quest = QuestStore.getQuest(adCreativeId);
    let prop;
    if (quest != null) {
      prop = quest.trafficMetadataSealed;
    }
    return prop;
  }
}
export function getAdContext(sourceQuestContent, item) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(tmp, item);
    let adContext;
    if (tmp4 != null) {
      adContext = tmp4.adContext;
    }
    return adContext;
  }
}
export function captureQuestsException(error, tags) {
  const obj2 = {};
  const merged = Object.assign(tags);
  tags = undefined;
  if (tags != null) {
    tags = tags.tags;
  }
  const obj3 = {};
  const merged1 = Object.assign(tags);
  obj3.app_context = "quests";
  obj2.tags = obj3;
  SentryUtilsDefault.captureException(error, obj2);
}
