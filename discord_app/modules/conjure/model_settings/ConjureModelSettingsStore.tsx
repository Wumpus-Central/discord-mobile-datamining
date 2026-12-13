// discord_app/modules/conjure/model_settings/ConjureModelSettingsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
let c1 = null;
const Store = initializeDefault.Store;
class ConjureModelSettingsStore extends Store {}
const prototype = ConjureModelSettingsStore.prototype;
prototype["getModelSettings"] = function getModelSettings(projectId) {
  value = map.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getLandingCatalog"] = function getLandingCatalog() {
  return c1;
};
const conjureModelSettingsStore = new ConjureModelSettingsStore(DispatcherDefault, {
  CONJURE_MODEL_SETTINGS_SET: function handleModelSettingsSet(tierSettings) {
    const result = map.set(tierSettings.projectId, {
      tierSettings: tierSettings.tierSettings,
      tiers: tierSettings.tiers,
      choices: tierSettings.choices,
    });
  },
  CONJURE_MODEL_CATALOG_SET: function handleModelCatalogSet(catalog) {
    catalog = catalog.catalog;
  },
  LOGOUT: function handleLogout() {
    map.clear();
    c1 = null;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureModelSettingsStore.tsx");

export default conjureModelSettingsStore;
