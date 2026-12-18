// === Module 10976: applicationWidgetSurfaces ===

// Module 10976 (applicationWidgetSurfaces)
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 10977 */;
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 10978 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export function isConjureContent(arg0) {
  return arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
}
export function hasApplicationWidgetCard(data) {
  return null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM] || false;
}