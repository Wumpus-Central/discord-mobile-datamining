// === Module 5145: ? ===

// Module 5145
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod5146 from "module_5146" /* 5146 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod5146);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/panels/web/components/account/LabsActiveHoverCard.messages.js");

export default messagesProxy;
export const messagesLoader = loader;