// discord_app/modules/premium/file_upload/useEclairMarketingEligible.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import EclairExperiment2 from "../experiments/EclairExperiment.tsx";
import EclairAnnouncementVariant from "EclairAnnouncementVariant.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/file_upload/useEclairMarketingEligible.tsx");

export function useEclairAnnouncementEligible(MainViewTooltipActionSheets) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    EclairAnnouncementVariant.getEclairAnnouncementVariant(currentUser.getCurrentUser()),
  );
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER;
}
export function useEclairUpsellEligible(MainViewTooltipActionSheets) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    EclairAnnouncementVariant.getEclairAnnouncementVariant(currentUser.getCurrentUser()),
  );
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.UPSELL;
}
