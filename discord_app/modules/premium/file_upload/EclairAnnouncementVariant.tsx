// discord_app/modules/premium/file_upload/EclairAnnouncementVariant.tsx
import PremiumConstants from "../PremiumConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const PremiumTypes = PremiumConstants.PremiumTypes;
const EclairAnnouncementVariant = { SUBSCRIBER: "subscriber", UPSELL: "upsell" };
const result = size.fileFinishedImporting("modules/premium/file_upload/EclairAnnouncementVariant.tsx");

export { EclairAnnouncementVariant };
export function getEclairAnnouncementVariant(currentUser) {
  let tmp = null;
  if (null != currentUser) {
    tmp = null;
    if (currentUser.premiumType !== PremiumTypes.TIER_2) {
      if (currentUser.premiumType === tmp2.TIER_0) {
        let UPSELL = obj.SUBSCRIBER;
      } else {
        UPSELL = obj.UPSELL;
      }
    }
  }
  return tmp;
}
