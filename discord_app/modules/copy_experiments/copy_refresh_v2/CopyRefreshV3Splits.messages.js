// === Module 4989: ? ===

// Module 4989
import AssetJsonUtils from "AssetJsonUtils" /* 1117 */;
import _mod4990 from "module_4990" /* 4990 */;
import module_1153_mod from "module_1153" /* 1153 */;
import size from "module_2" /* 2 */;

let module_1153 = module_1153_mod;
const loader = module_1153.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod4990);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1153 = module_1153_mod;
const messagesProxy = module_1153.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/copy_experiments/copy_refresh_v2/CopyRefreshV3Splits.messages.js");

export default messagesProxy;
export const messagesLoader = loader;