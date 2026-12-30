// === Module 11159: ConjureViewsActionCreators ===

// Module 11159 (ConjureViewsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11057 */;
import conjurePendingViewPlacement from "conjurePendingViewPlacement" /* 11156 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/views/ConjureViewsActionCreators.tsx");

export function setConjurePendingViewPlacement(projectId, pendingPlacement) {
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
  let isConjureLiveResult = null != publishStatus;
  if (isConjureLiveResult) {
    isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus.views;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = !conjurePendingViewPlacement.conjurePendingViewPlacementDiffers(publishStatus.views, pendingPlacement);
  }
  const obj4 = { type: "CONJURE_PENDING_VIEW_PLACEMENT_SET", projectId, placement: null };
  let tmp7 = null;
  if (!isConjureLiveResult) {
    ({ activity: obj5.activity, voiceChannel: obj5.voiceChannel } = pendingPlacement);
    tmp7 = { activity: null, voiceChannel: null };
    const obj7 = { activity: null, voiceChannel: null };
  }
  obj4.placement = tmp7;
  DispatcherDefault.dispatch(obj4);
}