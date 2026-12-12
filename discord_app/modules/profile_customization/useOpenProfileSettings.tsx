// discord_app/modules/profile_customization/useOpenProfileSettings.tsx
import _mod19 from "../../../_runtime/metro/00019__.js";
import openProfileSettings from "openProfileSettings.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
  const isEligibleForUserProfileWYSIWYGEditing = guild(scrollPosition[1]).useIsEligibleForUserProfileWYSIWYGEditing(
    "useOpenProfileSettings",
  );
  items = [guild, scrollPosition, initialTab, analyticsLocations, isEligibleForUserProfileWYSIWYGEditing];
  return initialTab(
    () =>
      openProfileSettings.openProfileSettings({
        guild,
        scrollPosition,
        initialTab,
        analyticsLocations,
        isWYSIWYGEnabled: isEligibleForUserProfileWYSIWYGEditing,
      }),
    items,
  );
}
