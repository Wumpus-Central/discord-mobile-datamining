// === Module 16074: AdPersonalizationStore ===

// Module 16074 (AdPersonalizationStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;

function reset() {
  firstPartyLocked = false;
}
let firstPartyLocked = false;
const Store = initializeDefault.Store;
class AdPersonalizationStore extends Store {
}
const prototype = AdPersonalizationStore.prototype;
prototype["isFirstPartyLocked"] = function isFirstPartyLocked() {
  return firstPartyLocked;
};
prototype["isThirdPartyLocked"] = function isThirdPartyLocked() {
  return firstPartyLocked;
};
const adPersonalizationStore = new AdPersonalizationStore(DispatcherDefault, {
  AD_PERSONALIZATION_TOGGLES_RESTRICTED: function handleAdPersonalizationTogglesRestricted(disabled) {
    let flag = disabled.disabled;
    if (flag == null) {
      flag = false;
    }
    firstPartyLocked = disabled.firstPartyLocked;
    if (firstPartyLocked == null) {
      firstPartyLocked = flag;
    }
    if (!firstPartyLocked) {
      let thirdPartyLocked = disabled.thirdPartyLocked;
      if (thirdPartyLocked == null) {
        thirdPartyLocked = flag;
      }
      firstPartyLocked = thirdPartyLocked;
    }
  },
  CONNECTION_OPEN: reset,
  LOGOUT: reset
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/ads/AdPersonalizationStore.tsx");

export default adPersonalizationStore;