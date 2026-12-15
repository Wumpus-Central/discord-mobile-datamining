// === Module 18199: CollectiblesShopSearchSetting ===

// Module 18199 (CollectiblesShopSearchSetting)
import Constants from "Constants" /* 1071 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    return "";
  },
  parent: null,
  unsearchable: true,
  screen: {
    route: Constants.UserSettingsSections.COLLECTIBLES_SHOP_SEARCH,
    getComponent() {
      return require("CollectiblesShopSearchScreen").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/CollectiblesShopSearchSetting.tsx");

export default route;