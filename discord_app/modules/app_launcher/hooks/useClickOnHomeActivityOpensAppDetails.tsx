// === Module 12871: useClickOnHomeActivityOpensAppDetails ===

// Module 12871 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5043 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}