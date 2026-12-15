// discord_app/modules/user_settings/defs/native/CollectiblesShopSearchSetting.tsx
import Constants from "../../../../Constants.tsx";
import SettingBuilders from "../../../settings/native/renderer/SettingBuilders.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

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
    },
  },
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/CollectiblesShopSearchSetting.tsx");

export default route;
