// === Module 11084: applicationWidgetSurfaces ===

// Module 11084 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11085 */;
import resolvedValuesFromUserApplicationIdentityProfile from "resolvedValuesFromUserApplicationIdentityProfile" /* 11086 */;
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