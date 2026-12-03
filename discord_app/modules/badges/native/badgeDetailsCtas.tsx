// === Module 13736: badgeDetailsCtas ===

// Module 13736 (badgeDetailsCtas)
import Constants from "Constants" /* 1071 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import util from "util" /* 1112 */;
import Link from "Link" /* 1504 */;
import RootNavigationRef from "RootNavigationRef" /* 5328 */;
import openURLDefault from "openURL" /* 5852 */;
import QuestContent from "QuestContent" /* 6017 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7593 */;
import openUserSettings from "openUserSettings" /* 8164 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8239 */;
import BadgeId from "BadgeId" /* 8675 */;
import QuestsEligibility from "QuestsEligibility" /* 9613 */;
import QuestUtils from "QuestUtils" /* 9618 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10248 */;
import size from "module_2" /* 2 */;

const UserSettingsSections = Constants.UserSettingsSections;
const constants = CollectiblesShopConstants.CollectiblesMobileShopScreen;
let obj = { [BadgeId.BadgeId.STAFF]: obj2, [BadgeId.BadgeId.PREMIUM_TENURE]: obj3, [BadgeId.BadgeId.GUILD_BOOSTER]: obj4, [BadgeId.BadgeId.ORB_PROFILE]: obj5 };
obj[BadgeId.BadgeId.QUEST_COMPLETED] = {
  ctaLabel() {
    const intl = util.intl;
    return intl.string(util.t.swICIT);
  },
  ctaAction() {
    obj = QuestUtils;
    return obj.openQuestHome({ fromContent: QuestContent.QuestContent.QUEST_BADGE, pop: false });
  },
  isAvailable: QuestsEligibility.getIsEligibleForQuests
};
obj[BadgeId.BadgeId.GIFTING] = {
  ctaLabel() {
    const intl = util.intl;
    return intl.string(util.t["nUA/JW"]);
  },
  ctaAction() {
    const obj2 = { analyticsLocations: null };
    items = [AnalyticsLocationDefault.BADGE];
    obj2.analyticsLocations = items;
    return utils_openGiftModal.openGiftModal(obj2);
  }
};
const result = size.fileFinishedImporting("modules/badges/native/badgeDetailsCtas.tsx");

export function getBadgeDetailsCta(badge_id) {
  let isAvailable;
  if (obj[badge_id] != null) {
    isAvailable = obj.isAvailable;
  }
  return obj[badge_id];
}