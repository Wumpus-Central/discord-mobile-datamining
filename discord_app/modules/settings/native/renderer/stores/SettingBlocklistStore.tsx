// === Module 16033: SettingBlocklistStore ===

// Module 16033 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5233 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;