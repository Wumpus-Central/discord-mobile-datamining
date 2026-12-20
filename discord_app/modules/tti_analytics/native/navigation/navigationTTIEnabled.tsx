// === Module 19299: navigationTTIEnabled ===

// Module 19299 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16676 */;
import NavigationTTIExperiment2 from "NavigationTTIExperiment" /* 19300 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}