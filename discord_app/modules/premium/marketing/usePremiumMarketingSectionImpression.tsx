// === Module 14508: usePremiumMarketingSectionImpression ===

// Module 14508 (usePremiumMarketingSectionImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpression from "useTrackImpression" /* 5932 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import noop from "module_19" /* 19 */;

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
      const obj2 = { type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, name: discord_common_AnalyticsUtils.ImpressionNames.PREMIUM_MARKETING_SURFACE, properties: null };
      const obj3 = { location_stack: analyticsLocations };
      obj2.properties = obj3;
      useTrackImpression.trackImpression(obj2, false, true);
    }
  }, items);
};