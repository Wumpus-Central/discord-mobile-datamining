// discord_app/modules/user_profile/applicationWidgetSurfaces.tsx
import ApplicationWidgetConfigSurface from "../../../discord_common/js/shared/shared-constants/ApplicationWidgetConfigSurface.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = resolvedValuesFromUserApplicationIdentityProfile.hasConjureLayout;
export const isConjureContent = resolvedValuesFromUserApplicationIdentityProfile.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult =
    null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] &&
    null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    hasConjureLayoutResult = resolvedValuesFromUserApplicationIdentityProfile.hasConjureLayout(data);
    const tmpResult = resolvedValuesFromUserApplicationIdentityProfile;
  }
  return hasConjureLayoutResult;
}
