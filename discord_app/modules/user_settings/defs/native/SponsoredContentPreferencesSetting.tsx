// === Module 18456: SponsoredContentPreferencesSetting ===

// Module 18456 (SponsoredContentPreferencesSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import _modDef2341 from "module_2341" /* 2341 */;
import QuestsIcon from "QuestsIcon" /* 14883 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18452 */;
import SettingBuilders from "SettingBuilders" /* 12148 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef2341.XUj46U);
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