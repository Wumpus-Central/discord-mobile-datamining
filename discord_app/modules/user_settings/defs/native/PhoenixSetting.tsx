// === Module 17392: PhoenixSetting ===

// Module 17392 (PhoenixSetting)
import jsxProd from "jsxProd" /* 21 */;
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1112 */;
import _modDef4730 from "module_4730" /* 4730 */;
import Badge from "Badge" /* 6160 */;
import NitroWheelIcon from "NitroWheelIcon" /* 9638 */;
import FireIcon from "FireIcon" /* 14311 */;
import PhoenixEntrypoint from "PhoenixEntrypoint" /* 17394 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const jsx = jsxProd.jsx;
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4730["3uRAgZ"]);
  },
  useSearchTerms() {
    const intl = util.intl;
    items = [intl.string(util.t.EYxi0o)];
    return items;
  },
  parent: null,
  IconComponent: FireIcon.FireIcon,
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