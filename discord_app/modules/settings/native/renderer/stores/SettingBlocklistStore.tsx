// === Module 16995: SettingBlocklistStore ===

// Module 16995 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5993 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;