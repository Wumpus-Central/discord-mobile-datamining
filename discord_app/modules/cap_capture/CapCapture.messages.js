// === Module 2275: ? ===

// Module 2275
import AssetJsonUtils from "AssetJsonUtils" /* 1118 */;
import _mod2276 from "module_2276" /* 2276 */;
import module_1154_mod from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

let module_1154 = module_1154_mod;
const loader = module_1154.createLoader({
  () => {
    const jsonAsset = AssetJsonUtils.loadJsonAsset(_mod2276);
    return jsonAsset.then((result) => ({ default: result }));
  }
}, "en-US");
let module_1154 = module_1154_mod;
const messagesProxy = module_1154.makeMessagesProxy(loader);
const result = size.fileFinishedImporting("modules/cap_capture/CapCapture.messages.js");

export default messagesProxy;
export const messagesLoader = loader;