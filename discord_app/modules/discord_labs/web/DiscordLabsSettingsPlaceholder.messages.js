// === Module 2234: ? ===

// Module 2234
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2235 from "module_2235" /* 2235 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2235);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/discord_labs/web/DiscordLabsSettingsPlaceholder.messages.js");

export default messagesProxy;
export const messagesLoader = loader;