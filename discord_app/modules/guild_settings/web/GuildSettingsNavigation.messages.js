// === Module 2901: ? ===

// Module 2901
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2902 from "module_2902" /* 2902 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2902);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/guild_settings/web/GuildSettingsNavigation.messages.js");

export default messagesProxy;
export const messagesLoader = loader;