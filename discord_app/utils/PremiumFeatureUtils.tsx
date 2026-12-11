// discord_app/utils/PremiumFeatureUtils.tsx
import PremiumTypeUtils from "PremiumTypeUtils.tsx";
import EclairExperiment2 from "../modules/premium/experiments/EclairExperiment.tsx";
import OverridePremiumTypeStore from "../modules/premium/OverridePremiumTypeStore.tsx";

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
      const nitroFileUploadLimitBytes = getNitroFileUploadLimitBytes(6572);
      getNitroFileUploadLimitBytes = nitroFileUploadLimitBytes.getNitroFileUploadLimitBytes;
      obj = { location: "getUserMaxFileSize" };
      let fileSize = getNitroFileUploadLimitBytes(obj);
    } else {
      if (currentUser.premiumType === tmp4.TIER_0) {
        const nitroFileUploadLimitBytes1 = getNitroFileUploadLimitBytes(9990);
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
({
  MAX_ECLAIR_SIZE: hasOwnProperty,
  PremiumTypes: closure_6,
  PremiumUserLimits: metroImportDefault,
} = PremiumConstants);
const size = fn(2);
const result = size.fileFinishedImporting("utils/PremiumFeatureUtils.tsx");

export default { getUserMaxFileSize };
export { getUserMaxFileSize };
export function hasEclairUploadLimit(stateFromStores, PremiumUpsellActionSheet) {
  let tmp = null == stateFromStores;
  if (!tmp) {
    tmp = !PremiumTypeUtils.isPremiumExactly(stateFromStores, timestampProducer.TIER_0);
  }
  let enabled = !tmp;
  if (!tmp) {
    const EclairExperiment = EclairExperiment2.EclairExperiment;
    const obj2 = { location: PremiumUpsellActionSheet };
    enabled = EclairExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
  }
  return enabled;
}
