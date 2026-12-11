// === Module 20504: UserOfferManager ===

// Module 20504 (UserOfferManager)
import UserStore from "UserStore" /* 1389 */;
import UserOfferStore from "UserOfferStore" /* 6057 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;

let require = fn;
const PaymentGateways = fn(1082).PaymentGateways;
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
    if (obj.isIOS()) {
      const obj2 = { offerId: "t", paymentGatewayOverride: constants.APPLE_ADVANCED_COMMERCE };
      const tmp4 = obj2;
    }
    let isPremiumResult = null == currentUser || !currentUser.verified;
    if (!isPremiumResult) {
      isPremiumResult = applyArgumentsResult(dependencyMap[5]).isPremium(currentUser);
      const tmp2Result = applyArgumentsResult(dependencyMap[5]);
    }
    if (!isPremiumResult) {
      isPremiumResult = fetchingOffer.isFetchingOffer();
    }
    if (!isPremiumResult) {
      const userOffer = applyArgumentsResult(dependencyMap[6]).fetchUserOffer("MobilePremiumOfferManager", true, tmp4);
      const tmp2Result2 = applyArgumentsResult(dependencyMap[6]);
    }
    obj = applyArgumentsResult(dependencyMap[4]);
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/UserOfferManager.tsx");

export default prototype1;