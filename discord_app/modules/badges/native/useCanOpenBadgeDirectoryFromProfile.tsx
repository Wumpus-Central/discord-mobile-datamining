// discord_app/modules/badges/native/useCanOpenBadgeDirectoryFromProfile.tsx
import BadgeManagementExperiment from "../BadgeManagementExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/badges/native/useCanOpenBadgeDirectoryFromProfile.tsx");

export function useCanOpenBadgeDirectoryFromProfile(location) {
  return BadgeManagementExperiment.useIsBadgeManagementEnabled({ location: location.location });
}
