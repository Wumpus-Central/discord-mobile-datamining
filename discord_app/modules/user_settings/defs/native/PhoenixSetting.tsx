// === Module 17682: PhoenixSetting ===

// Module 17682 (PhoenixSetting)
import jsxProd from "jsxProd" /* 21 */;
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import _modDef4850 from "module_4850" /* 4850 */;
import Badge from "Badge" /* 6842 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8716 */;
import BeakerIcon from "BeakerIcon" /* 17513 */;
import PhoenixEntrypoint from "PhoenixEntrypoint" /* 17684 */;
import SettingBuilders from "SettingBuilders" /* 11687 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const jsx = jsxProd.jsx;
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4850["3uRAgZ"]);
  },
  useSearchTerms() {
    const intl = util.intl;
    items = [intl.string(util.t.EYxi0o)];
    return items;
  },
  parent: null,
  IconComponent: BeakerIcon.BeakerIcon,
  useTrailing: function usePhoenixSettingTrailing() {
    let tmp2 = null;
    if (obj.useConfig({ location: "PhoenixSetting" }, { autoTrackExposure: false }).requiresNitro) {
      const obj2 = { type: "early_access", variant: "expressive", icon: NitroWheelIcon.NitroWheelIcon };
      tmp2 = jsx(Badge.Badge, { type: "early_access", variant: "expressive", icon: NitroWheelIcon.NitroWheelIcon });
    }
    return tmp2;
  },
  usePredicate: function usePhoenixSettingPredicate() {
    return PhoenixEntrypoint.useIsPhoenixEntrypointVisible("PhoenixSetting", true);
  },
  screen: {
    route: Constants.UserSettingsSections.PHOENIX,
    getComponent() {
      return require("PhoenixSettingsScreen").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/PhoenixSetting.tsx");

export default route;