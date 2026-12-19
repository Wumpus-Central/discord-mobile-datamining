// discord_app/modules/premium/marketing/usePremiumMarketingSectionImpression.tsx
import discord_common_AnalyticsUtils from "../../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import useTrackImpression from "../../app_analytics/useTrackImpression.tsx";
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/marketing/usePremiumMarketingSectionImpression.tsx");

export default function usePremiumMarketingSectionImpression(PREMIUM_MARKETING_PLAN_COMPARISON) {
  const analyticsLocations = useAnalyticsLocationsDefault(PREMIUM_MARKETING_PLAN_COMPARISON).analyticsLocations;
  importDefault = noop.useRef(false);
  items = [analyticsLocations];
  return noop.useCallback((arg0) => {
    let tmp = arg0;
    if (arg0) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      const obj2 = {
        type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW,
        name: discord_common_AnalyticsUtils.ImpressionNames.PREMIUM_MARKETING_SURFACE,
        properties: null,
      };
      const obj3 = { location_stack: analyticsLocations };
      obj2.properties = obj3;
      useTrackImpression.trackImpression(obj2, false, true);
    }
  }, items);
}
