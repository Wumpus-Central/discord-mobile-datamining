// === Module 5064: ? ===

// Module 5064
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod5065 from "module_5065" /* 5065 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod5065);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/guild_settings/native/ChannelReorder.messages.js");

export default messagesProxy;
export const messagesLoader = loader;