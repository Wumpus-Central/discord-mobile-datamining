// === Module 16580: usePendingBadgeSettings ===

// Module 16580 (usePendingBadgeSettings)
import initialize from "initialize" /* 504 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8716 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/badges/usePendingBadgeSettings.tsx");

export default function usePendingBadgeSettings() {
  items = [UserProfileSettingsStore];
  return initialize.useStateFromStoresObject(items, () => {
    pendingChanges = pendingChanges.getPendingChanges();
    return { pendingBadgeDisplayOrder: pendingChanges.pendingBadgeDisplayOrder, pendingBadgeHiddenBadges: pendingChanges.pendingBadgeHiddenBadges };
  }, []);
};