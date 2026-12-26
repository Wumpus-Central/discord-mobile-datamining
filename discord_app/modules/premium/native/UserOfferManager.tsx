// === Module 20880: UserOfferManager ===

// Module 20880 (UserOfferManager)
import UserStore from "UserStore" /* 1392 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;

let require = fn;
const prototype = function UserOfferManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  require = applyArgumentsResult;
  applyArgumentsResult.actions = {
    POST_CONNECTION_OPEN() {
      return applyArgumentsResult.handlePostConnectionOpen();
    }
  };
  applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
    currentUser = currentUser.getCurrentUser();
    let isPremiumResult = null == currentUser || !currentUser.verified;
    if (!isPremiumResult) {
      isPremiumResult = applyArgumentsResult(2117).isPremium(currentUser);
      const obj = applyArgumentsResult(2117);
    }
    if (!isPremiumResult) {
      isPremiumResult = fetchingOffer.isFetchingOffer();
    }
    if (!isPremiumResult) {
      const userOffer = applyArgumentsResult(8810).fetchUserOffer("MobilePremiumOfferManager");
      const obj2 = applyArgumentsResult(8810);
    }
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/UserOfferManager.tsx");

export default prototype1;