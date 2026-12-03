// === Module 4902: ? ===

// Module 4902
import AssetJsonUtils from "AssetJsonUtils" /* 1116 */;
import _mod4903 from "module_4903" /* 4903 */;
import module_1152_mod from "module_1152" /* 1152 */;
import size from "module_2" /* 2 */;

let module_1152 = module_1152_mod;
const loader = module_1152.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod4903);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1152 = module_1152_mod;
const messagesProxy = module_1152.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/premium/announcement/AnnouncementModal.messages.js");

export default messagesProxy;
export const messagesLoader = loader;