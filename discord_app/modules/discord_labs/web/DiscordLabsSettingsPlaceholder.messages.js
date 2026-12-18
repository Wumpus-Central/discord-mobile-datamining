// === Module 2203: ? ===

// Module 2203
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2204 from "module_2204" /* 2204 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2204);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/discord_labs/web/DiscordLabsSettingsPlaceholder.messages.js");

export default messagesProxy;
export const messagesLoader = loader;