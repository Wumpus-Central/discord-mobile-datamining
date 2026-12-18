// === Module 9101: WaterwheelsDiscoverContentTypesExperiment ===

// Module 9101 (WaterwheelsDiscoverContentTypesExperiment)
import DurationsDefault from "Durations" /* 1088 */;

const announcement = "announcement";
const result = 10 * DurationsDefault.Millis.MINUTE;
const ApexExperiment = fn(1455);
const obj2 = { name: "2026-12-waterwheels-discover-content-types", kind: "user", defaultConfig: { contentTypes: [] }, variations: null };
const obj3 = { 0: { contentTypes: [] }, 1: null };
const obj4 = { contentTypes: null };
const items = ["announcement"];
obj4.contentTypes = items;
obj3[1] = obj4;
obj2.variations = obj3;
const apexExperiment = ApexExperiment.createApexExperiment(obj2);
const size = fn(2);
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverContentTypesExperiment.tsx");

export const ANNOUNCEMENT_CONTENT_TYPE = "announcement";
export const DISCOVER_ANNOUNCEMENT_TTL_MS = result;
export const WaterwheelsDiscoverContentTypesExperiment = apexExperiment;
export function trackDiscoverAnnouncementExposure(WaterwheelsDiscoverPanel) {
  const config = apexExperiment.getConfig({ location: WaterwheelsDiscoverPanel });
}
export function getDiscoverAnnouncementEnabled(fetchDehydrated) {
  const contentTypes = apexExperiment.getConfig({ location: fetchDehydrated }, { autoTrackExposure: false }).contentTypes;
  return contentTypes.includes(announcement);
}