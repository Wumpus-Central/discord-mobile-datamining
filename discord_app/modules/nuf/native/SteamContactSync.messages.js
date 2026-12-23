// === Module 2240: ? ===

// Module 2240
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2241 from "module_2241" /* 2241 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2241);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/nuf/native/SteamContactSync.messages.js");

export default messagesProxy;
export const messagesLoader = loader;