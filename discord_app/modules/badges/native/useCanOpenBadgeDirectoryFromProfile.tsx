// === Module 14547: useCanOpenBadgeDirectoryFromProfile ===

// Module 14547 (useCanOpenBadgeDirectoryFromProfile)
import BadgeManagementExperiment from "BadgeManagementExperiment" /* 13727 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/useCanOpenBadgeDirectoryFromProfile.tsx");

export function useCanOpenBadgeDirectoryFromProfile(location) {
  return BadgeManagementExperiment.useIsBadgeManagementEnabled({ location: location.location });
}