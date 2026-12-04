// === Module 10061: PremiumFeatureUtils ===

// Module 10061 (PremiumFeatureUtils)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2113 */;
import OverridePremiumTypeStore from "OverridePremiumTypeStore" /* 1390 */;

require = fn;
function getUserMaxFileSize(currentUser) {
  if (null == currentUser) {
    let tmp3 = React3;
  } else {
    if (currentUser.isStaff()) {
      if (!OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser)) {
        tmp3 = React4;
      }
    }
    if (tmp != currentUser.premiumType) {
      let getNitroFileUploadLimitBytes = require;
      let obj = dependencyMap;
      PremiumTypeUtils;
    }
    if (currentUser.premiumType === TIER_2.TIER_2) {
      const nitroFileUploadLimitBytes = getNitroFileUploadLimitBytes(6544);
      getNitroFileUploadLimitBytes = nitroFileUploadLimitBytes.getNitroFileUploadLimitBytes;
      obj = { location: "getUserMaxFileSize" };
      let fileSize = getNitroFileUploadLimitBytes(obj);
    } else {
      if (currentUser.premiumType === tmp4.TIER_0) {
        const nitroFileUploadLimitBytes1 = getNitroFileUploadLimitBytes(10062);
        if (nitroFileUploadLimitBytes1.getIsEclairEnabled("getUserMaxFileSize")) {
          fileSize = hasOwnProperty;
        }
      }
      fileSize = metroImportDefault[currentUser.premiumType].fileSize;
    }
  }
  return tmp3;
}
const Constants = fn(1071);
({ MAX_ATTACHMENT_SIZE: c3, MAX_STAFF_ATTACHMENT_SIZE: closure_4 } = Constants);
const PremiumConstants = fn(1391);
({ MAX_ECLAIR_SIZE: hasOwnProperty, PremiumTypes: closure_6, PremiumUserLimits: metroImportDefault } = PremiumConstants);
const size = fn(2);
const result = size.fileFinishedImporting("utils/PremiumFeatureUtils.tsx");

export default { getUserMaxFileSize };
export { getUserMaxFileSize };