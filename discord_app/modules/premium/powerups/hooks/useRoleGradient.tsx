// discord_app/modules/premium/powerups/hooks/useRoleGradient.tsx
import useHasEnhancedRoleColors from "useHasEnhancedRoleColors.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useRoleGradient.tsx");

export function useFeatureCheckedRoleColorStrings(arg0, arg1, primaryColor) {
  let tmp2 = null != primaryColor;
  if (tmp2) {
    tmp2 = null != primaryColor.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != primaryColor.secondaryColor;
  }
  let tmp3 = null;
  if (tmp) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = primaryColor;
    }
  }
  return tmp3;
}
export function useFeatureCheckedRoleColorStringsForRole(guildId, role, colorStrings) {
  let tmp2 = null != colorStrings;
  const hasEnhancedRoleColorsForRole = useHasEnhancedRoleColors.useHasEnhancedRoleColorsForRole(guildId, role);
  if (tmp2) {
    tmp2 = null != colorStrings.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != colorStrings.secondaryColor;
  }
  let tmp3 = null;
  if (hasEnhancedRoleColorsForRole) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = colorStrings;
    }
  }
  return tmp3;
}
export function getFeatureCheckedRoleColorStrings(id, role, primaryColor) {
  let tmp2 = null != primaryColor;
  const hasEnhancedRoleColorsForRole = useHasEnhancedRoleColors.getHasEnhancedRoleColorsForRole(id, role);
  if (tmp2) {
    tmp2 = null != primaryColor.primaryColor;
  }
  if (tmp2) {
    tmp2 = null != primaryColor.secondaryColor;
  }
  let tmp3 = null;
  if (hasEnhancedRoleColorsForRole) {
    tmp3 = null;
    if (tmp2) {
      tmp3 = primaryColor;
    }
  }
  return tmp3;
}
