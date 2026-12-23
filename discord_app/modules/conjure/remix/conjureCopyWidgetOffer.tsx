// === Module 11034: conjureCopyWidgetOffer ===

// Module 11034 (conjureCopyWidgetOffer)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyWidgetOffer.tsx");

export function hasProfileWidget(supported_surfaces) {
  let flag;
  if (supported_surfaces != null) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    if (supported_surfaces != null) {
      flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function setConjureCopyWidgetOffered(application_id, offered) {
  DispatcherDefault.dispatch({ type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId: application_id, offered });
}