// === Module 10189: PremiumFeatureUtils ===

// Module 10189 (PremiumFeatureUtils)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2117 */;
import UploadLimits from "UploadLimits" /* 6769 */;
import EclairExperiment2 from "EclairExperiment" /* 10190 */;
import OverridePremiumTypeStore from "OverridePremiumTypeStore" /* 1393 */;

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
    if (currentUser.premiumType === timestampProducer.TIER_2) {
      const nitroFileUploadLimitBytes = getNitroFileUploadLimitBytes(6735);
      getNitroFileUploadLimitBytes = nitroFileUploadLimitBytes.getNitroFileUploadLimitBytes;
      obj = { location: "getUserMaxFileSize" };
      let fileSize = getNitroFileUploadLimitBytes(obj);
    } else {
      if (currentUser.premiumType === tmp4.TIER_0) {
        const nitroFileUploadLimitBytes1 = getNitroFileUploadLimitBytes(10190);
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
const PremiumConstants = fn(1394);
({ MAX_ECLAIR_SIZE: hasOwnProperty, PremiumTypes: closure_6, PremiumUserLimits: metroImportDefault } = PremiumConstants);
const size = fn(2);
const result = size.fileFinishedImporting("utils/PremiumFeatureUtils.tsx");

export default { getUserMaxFileSize };
export { getUserMaxFileSize };
export function hasEclairUploadLimit(currentUser, PremiumUpsellActionSheet) {
  let tmp = null == currentUser;
  if (!tmp) {
    tmp = !PremiumTypeUtils.isPremiumExactly(currentUser, timestampProducer.TIER_0);
  }
  let enabled = !tmp;
  if (!tmp) {
    const EclairExperiment = EclairExperiment2.EclairExperiment;
    const obj2 = { location: PremiumUpsellActionSheet };
    enabled = EclairExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
  }
  return enabled;
}
export function trackEclairUploadExposure(items) {
  if (items.some((item) => item > UploadLimits.FREE_UPLOAD_LIMIT_BYTES)) {
    const EclairExperiment = EclairExperiment2.EclairExperiment;
    const config = EclairExperiment.getConfig({ location: "uploadFileOver20MB" });
  }
}