// === Module 19424: navigationTTIEnabled ===

// Module 19424 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16806 */;
import NavigationTTIExperiment2 from "NavigationTTIExperiment" /* 19425 */;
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