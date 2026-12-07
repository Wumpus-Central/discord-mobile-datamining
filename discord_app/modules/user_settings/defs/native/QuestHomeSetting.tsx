// === Module 16921: defs/QuestHomeSetting ===

// Module 16921 (defs/QuestHomeSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import QuestContent from "QuestContent" /* 6057 */;
import QuestsEligibility from "QuestsEligibility" /* 9651 */;
import utils_QuestUtils from "utils/QuestUtils" /* 9672 */;
import QuestsIcon from "QuestsIcon" /* 14538 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.JALI2K);
  },
  usePredicate() {
    return QuestsEligibility.getIsEligibleForQuests();
  },
  parent: null,
  IconComponent: QuestsIcon.QuestsIcon,
  screen: {
    route: Constants.UserSettingsSections.QUESTS,
    getComponent() {
      return require("QuestHomeSetting").default;
    }
  },
  usePreNavigationAction() {
    return () => {
      const obj = utils_QuestUtils;
      const result = obj.setQuestHomeUtmContext({ fromContent: QuestContent.QuestContent.USER_SETTINGS });
      return true;
    };
  }
});
let result = size.fileFinishedImporting("modules/user_settings/defs/native/QuestHomeSetting.tsx");

export default route;