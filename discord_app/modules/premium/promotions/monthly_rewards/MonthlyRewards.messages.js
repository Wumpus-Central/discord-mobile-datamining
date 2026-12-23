// === Module 4237: ? ===

// Module 4237
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod4238 from "module_4238" /* 4238 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod4238);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/premium/promotions/monthly_rewards/MonthlyRewards.messages.js");

export default messagesProxy;
export const messagesLoader = loader;