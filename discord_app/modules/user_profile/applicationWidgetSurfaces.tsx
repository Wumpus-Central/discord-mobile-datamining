// === Module 11102: applicationWidgetSurfaces ===

// Module 11102 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11103 */;
import resolvedValuesFromUserApplicationIdentityProfile from "resolvedValuesFromUserApplicationIdentityProfile" /* 11104 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = resolvedValuesFromUserApplicationIdentityProfile.hasConjureLayout;
export const isConjureContent = resolvedValuesFromUserApplicationIdentityProfile.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    hasConjureLayoutResult = resolvedValuesFromUserApplicationIdentityProfile.hasConjureLayout(data);
    const tmpResult = resolvedValuesFromUserApplicationIdentityProfile;
  }
  return hasConjureLayoutResult;
}