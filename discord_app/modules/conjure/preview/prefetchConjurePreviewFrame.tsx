// discord_app/modules/conjure/preview/prefetchConjurePreviewFrame.tsx
import conjurePreviewSurface2 from "conjurePreviewSurface.tsx";
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces.tsx";
import conjurePreviewTargets from "conjurePreviewTargets.tsx";
import frameLaunchSteps from "../../frames/timing/frameLaunchSteps.tsx";
import FrameLaunchTimingTypes from "../../frames/timing/FrameLaunchTimingTypes.tsx";
import ConjurePagesStore from "../pages/ConjurePagesStore.tsx";
import ConjureLastIntegrationStatusStore from "../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore.tsx";

require = fn;
const isLaunched = fn(5580).isLaunched;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/prefetchConjurePreviewFrame.tsx");

export function prefetchConjurePreviewFrame(projectId, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.known;
  if (flag === undefined) {
    flag = false;
  }
  const project = ConjureProjectStore.getProject(projectId);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null != prop) {
    if (!isLaunched(obj11.getConjureBuilderPreviewFrame(prop))) {
      let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(projectId);
      }
      if (flag) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
        let views1;
        if (publishStatus != null) {
          const views = publishStatus.views;
          if (views != null) {
            views1 = views.views;
          }
        }
        if (views1 == null) {
          views1 = [];
        }
        let prop1;
        if (project != null) {
          prop1 = project.preview_supported_surfaces;
        }
        const result = conjurePreviewFrameSurfaces.builderPreviewFrameSurfaceOptions(prop1, views1);
        let previewAppChannels;
        if (publishStatus != null) {
          previewAppChannels = publishStatus.previewAppChannels;
        }
        if (previewAppChannels == null) {
          let preview_app_channels;
          if (integrationStatus != null) {
            preview_app_channels = integrationStatus.preview_app_channels;
          }
          previewAppChannels = preview_app_channels;
        }
        if (previewAppChannels == null) {
          previewAppChannels = [];
        }
        const tmp30Result = conjurePreviewFrameSurfaces;
        const tmp30Result9 = conjurePreviewTargets;
        const tmp30Result8 = conjurePreviewTargets;
        const previewTargetsResult = tmp30Result9.previewTargets(["frame"], result, previewAppChannels, views1);
        const tmp30Result10 = conjurePreviewFrameSurfaces;
        const previewSelection = ConjurePagesStore.getProjectView(projectId).previewSelection;
        const orderPreviewTargetsResult = tmp30Result8.orderPreviewTargets(
          tmp30Result9.previewTargets(["frame"], result, previewAppChannels, views1),
          ConjurePreviewSurfaceOrderStore.getOrder(projectId),
        );
        const previewFrameTarget = tmp30Result10.resolvePreviewFrameTarget(
          previewSelection,
          result,
          previewAppChannels,
          views1,
          conjurePreviewTargets.firstFramePreviewTarget(orderPreviewTargetsResult),
        );
        ({ view, frameSurface, appChannel } = previewFrameTarget);
        const tmp30Result11 = conjurePreviewTargets;
        const tmp30Result12 = conjurePreviewSurface2;
        let id;
        const conjurePreviewGuildId = conjurePreviewSurface2.getConjurePreviewGuildId(project);
        if (view != null) {
          id = view.id;
        }
        if (id == null) {
          id = appChannel;
        }
        const conjurePreviewSurface = tmp30Result12.getConjurePreviewSurface(conjurePreviewGuildId, frameSurface, id);
        const tmp30Result13 = conjurePreviewSurface2;
        frameLaunchSteps.prefetchFrameLaunch(
          FrameLaunchTimingTypes.LaunchTrigger.CONJURE_PREVIEW_PREFETCH,
          prop,
          conjurePreviewSurface,
        );
        const tmp30Result14 = frameLaunchSteps;
      } else {
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
      }
    }
    obj11 = conjurePreviewSurface2;
  }
}
