// === Module 19014: navigationTTIEnabled ===

// Module 19014 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16103 */;
import NavigationTTIExperiment2 from "NavigationTTIExperiment" /* 19015 */;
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