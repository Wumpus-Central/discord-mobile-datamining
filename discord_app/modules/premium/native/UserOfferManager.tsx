// === Module 20551: UserOfferManager ===

// Module 20551 (UserOfferManager)
import UserStore from "UserStore" /* 1389 */;
import UserOfferStore from "UserOfferStore" /* 6057 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7620 */;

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
      isPremiumResult = applyArgumentsResult(2114).isPremium(currentUser);
      const obj = applyArgumentsResult(2114);
    }
    if (!isPremiumResult) {
      isPremiumResult = fetchingOffer.isFetchingOffer();
    }
    if (!isPremiumResult) {
      const userOffer = applyArgumentsResult(8629).fetchUserOffer("MobilePremiumOfferManager");
      const obj2 = applyArgumentsResult(8629);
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