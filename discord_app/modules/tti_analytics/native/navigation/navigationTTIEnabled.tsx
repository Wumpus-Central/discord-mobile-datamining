// === Module 19446: navigationTTIEnabled ===

// Module 19446 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16825 */;
import NavigationTTIExperiment2 from "NavigationTTIExperiment" /* 19447 */;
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