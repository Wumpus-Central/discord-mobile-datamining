// discord_app/modules/conjure/views/ConjureViewsActionCreators.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import conjurePendingViewPlacement from "conjurePendingViewPlacement.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/views/ConjureViewsActionCreators.tsx");

export function setConjurePendingViewPlacement(projectId, conjureEffectivePendingPlacement) {
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
  let isConjureLiveResult = null != publishStatus;
  if (isConjureLiveResult) {
    isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus.views;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null == publishStatus.views.requestedAppLauncher;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = !conjurePendingViewPlacement.conjurePendingViewPlacementDiffers(
      publishStatus.views,
      conjureEffectivePendingPlacement,
    );
  }
  const obj4 = {
    type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
    projectId,
    placement: null,
    baseRequestedAppLauncher: null,
  };
  let tmp7 = null;
  if (!isConjureLiveResult) {
    ({ activity: obj5.activity, voiceChannel: obj5.voiceChannel } = conjureEffectivePendingPlacement);
    tmp7 = { activity: null, voiceChannel: null };
    const obj7 = { activity: null, voiceChannel: null };
  }
  obj4.placement = tmp7;
  let requestedAppLauncher;
  if (publishStatus != null) {
    const views = publishStatus.views;
    if (views != null) {
      requestedAppLauncher = views.requestedAppLauncher;
    }
  }
  if (requestedAppLauncher == null) {
    requestedAppLauncher = null;
  }
  obj4.baseRequestedAppLauncher = requestedAppLauncher;
  DispatcherDefault.dispatch(obj4);
}
