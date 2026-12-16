// === Module 20702: UserOfferManager ===

// Module 20702 (UserOfferManager)
import UserStore from "UserStore" /* 1390 */;
import UserOfferStore from "UserOfferStore" /* 6127 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7690 */;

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
      isPremiumResult = applyArgumentsResult(2115).isPremium(currentUser);
      const obj = applyArgumentsResult(2115);
    }
    if (!isPremiumResult) {
      isPremiumResult = fetchingOffer.isFetchingOffer();
    }
    if (!isPremiumResult) {
      const userOffer = applyArgumentsResult(8705).fetchUserOffer("MobilePremiumOfferManager");
      const obj2 = applyArgumentsResult(8705);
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