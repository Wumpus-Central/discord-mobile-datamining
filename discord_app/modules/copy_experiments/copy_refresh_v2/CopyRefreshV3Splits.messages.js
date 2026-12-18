// === Module 5070: ? ===

// Module 5070
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod5071 from "module_5071" /* 5071 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod5071);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/copy_experiments/copy_refresh_v2/CopyRefreshV3Splits.messages.js");

export default messagesProxy;
export const messagesLoader = loader;