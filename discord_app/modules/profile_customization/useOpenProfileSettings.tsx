// === Module 10444: useOpenProfileSettings ===

// Module 10444 (useOpenProfileSettings)
import _mod19 from "module_19" /* 19 */;
import openProfileSettings from "openProfileSettings" /* 10446 */;
import size from "module_2" /* 2 */;

_mod19.useCallback;
const result = size.fileFinishedImporting("modules/profile_customization/useOpenProfileSettings.tsx");

export default function useOpenProfileSettings() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const guild = obj.guild;
  const scrollPosition = obj.scrollPosition;
  const initialTab = obj.initialTab;
  const analyticsLocations = obj.analyticsLocations;
  const isEligibleForUserProfileWYSIWYGEditing = guild(scrollPosition[1]).useIsEligibleForUserProfileWYSIWYGEditing("useOpenProfileSettings");
  items = [guild, scrollPosition, initialTab, analyticsLocations, isEligibleForUserProfileWYSIWYGEditing];
  return initialTab(() => openProfileSettings.openProfileSettings({ guild, scrollPosition, initialTab, analyticsLocations, isWYSIWYGEnabled: isEligibleForUserProfileWYSIWYGEditing }), items);
};