// discord_app/modules/safety_hub/hooks/useEmitAppealIngestionEvent.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SafetyHubStore from "../SafetyHubStore.tsx";

const require = fn;
let closure_5 = fn(7999).SafetyHubAnalyticsActionSource;
const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/safety_hub/hooks/useEmitAppealIngestionEvent.tsx");

export function useEmitAppealIngestionEvent() {
  items = [SafetyHubStore];
  stateFromStores = stateFromStores(safetyHubAccountStanding[4]).useStateFromStores(items, () =>
    SafetyHubStore.getAppealClassificationId(),
  );
  const obj = stateFromStores(safetyHubAccountStanding[4]);
  const safetyHubClassification = stateFromStores(safetyHubAccountStanding[5]).useSafetyHubClassification(
    stateFromStores,
  );
  let obj2 = stateFromStores(safetyHubAccountStanding[5]);
  safetyHubAccountStanding = stateFromStores(safetyHubAccountStanding[6]).useSafetyHubAccountStanding();
  const obj3 = stateFromStores(safetyHubAccountStanding[6]);
  const items1 = [SafetyHubStore];
  const stateFromStores1 = stateFromStores(safetyHubAccountStanding[4]).useStateFromStores(items1, () =>
    SafetyHubStore.getIsDsaEligible(),
  );
  const items2 = [safetyHubAccountStanding.state, stateFromStores, safetyHubClassification, stateFromStores1];
  return stateFromStores1.useCallback((action) => {
    const obj2 = {
      action,
      account_standing: safetyHubAccountStanding.state,
      classification_ids: null,
      source: null,
      is_dsa_eligible: null,
      violation_type: null,
    };
    let tmp2 = null;
    if (null != stateFromStores) {
      const _Number = Number;
      items = [Number(tmp)];
      tmp2 = items;
    }
    obj2.classification_ids = tmp2;
    obj2.source = AppealIngestion.AppealIngestion;
    obj2.is_dsa_eligible = stateFromStores1;
    obj2.violation_type = safetyHubClassification.violationType;
    AnalyticsUtilsDefault.track(AnalyticEvents.SAFETY_HUB_ACTION, obj2);
  }, items2);
}
