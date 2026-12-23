// === Module 2669: ? ===

// Module 2669
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2670 from "module_2670" /* 2670 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2670);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/collectibles/native/search/CollectiblesShopSearchFilterSheet.messages.js");

export default messagesProxy;
export const messagesLoader = loader;