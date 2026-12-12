// === Module 18131: SponsoredContentPreferencesSetting ===

// Module 18131 (SponsoredContentPreferencesSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import _modDef2322 from "module_2322" /* 2322 */;
import QuestsIcon from "QuestsIcon" /* 14650 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18127 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef2322.XUj46U);
  },
  parent: null,
  IconComponent: QuestsIcon.QuestsIcon,
  usePredicate: AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled,
  screen: {
    route: Constants.UserSettingsSections.SPONSORED_CONTENT_PREFERENCES,
    getComponent() {
      return require("SponsoredContentPreferencesScreen").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SponsoredContentPreferencesSetting.tsx");

export default route;