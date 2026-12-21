// === Module 18054: ChangeLogSetting ===

// Module 18054 (ChangeLogSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6040 */;
import ChangeLogModal from "ChangeLogModal" /* 18055 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.LRmNAl);
  },
  parent: null,
  IconComponent: CircleInformationIcon.CircleInformationIcon,
  screen: {
    route: Constants.UserSettingsSections.CHANGE_LOG,
    getComponent() {
      return ChangeLogModal.ChangeLogScreen;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ChangeLogSetting.tsx");

export default route;