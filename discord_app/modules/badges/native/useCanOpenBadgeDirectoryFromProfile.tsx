// === Module 14512: useCanOpenBadgeDirectoryFromProfile ===

// Module 14512 (useCanOpenBadgeDirectoryFromProfile)
import BadgeManagementExperiment from "BadgeManagementExperiment" /* 13687 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/useCanOpenBadgeDirectoryFromProfile.tsx");

export function useCanOpenBadgeDirectoryFromProfile(location) {
  return BadgeManagementExperiment.useIsBadgeManagementEnabled({ location: location.location });
}