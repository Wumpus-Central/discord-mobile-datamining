// discord_app/modules/user_profile/applicationWidgetSurfaces.tsx
import ApplicationWidgetLayoutName from "../../../discord_common/js/shared/shared-constants/ApplicationWidgetLayoutName.tsx";
import ApplicationWidgetConfigSurface from "../../../discord_common/js/shared/shared-constants/ApplicationWidgetConfigSurface.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export function isConjureContent(arg0) {
  return (
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST
  );
}
export function hasApplicationWidgetCard(data) {
  return (
    (null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] &&
      null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM]) ||
    false
  );
}
