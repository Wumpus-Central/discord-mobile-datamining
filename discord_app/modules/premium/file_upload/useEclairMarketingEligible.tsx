// === Module 19912: useEclairMarketingEligible ===

// Module 19912 (useEclairMarketingEligible)
import initialize from "initialize" /* 504 */;
import EclairExperiment2 from "EclairExperiment" /* 9979 */;
import EclairAnnouncementVariant from "EclairAnnouncementVariant" /* 19881 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/file_upload/useEclairMarketingEligible.tsx");

export function useEclairAnnouncementEligible(MainViewTooltipActionSheets) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => EclairAnnouncementVariant.getEclairAnnouncementVariant(currentUser.getCurrentUser()));
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER;
}
export function useEclairUpsellEligible(MainViewTooltipActionSheets) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => EclairAnnouncementVariant.getEclairAnnouncementVariant(currentUser.getCurrentUser()));
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.UPSELL;
}