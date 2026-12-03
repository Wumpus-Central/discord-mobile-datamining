// === Module 4868: ? ===

// Module 4868
import AssetJsonUtils from "AssetJsonUtils" /* 1116 */;
import _mod4869 from "module_4869" /* 4869 */;
import module_1152_mod from "module_1152" /* 1152 */;
import size from "module_2" /* 2 */;

let module_1152 = module_1152_mod;
const loader = module_1152.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod4869);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1152 = module_1152_mod;
const messagesProxy = module_1152.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/user_settings/send_feedback/SendFeedback.messages.js");

export default messagesProxy;
export const messagesLoader = loader;