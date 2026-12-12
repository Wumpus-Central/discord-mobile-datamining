// discord_app/modules/conjure/preview/prefetchConjurePreviewFrame.tsx
import conjurePreviewSurface2 from "conjurePreviewSurface.tsx";
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces.tsx";
import frameLaunchSteps from "../../frames/timing/frameLaunchSteps.tsx";
import FrameLaunchTimingTypes from "../../frames/timing/FrameLaunchTimingTypes.tsx";
import ConjurePagesStore from "../pages/ConjurePagesStore.tsx";
import ConjureLastIntegrationStatusStore from "../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

require = fn;
const isLaunched = fn(5435).isLaunched;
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
    if (!isLaunched(obj8.getConjureBuilderPreviewFrame(prop))) {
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
        const tmp23Result = conjurePreviewFrameSurfaces;
        const previewSelection = ConjurePagesStore.getProjectView(projectId).previewSelection;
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
        const previewFrameTarget = tmp23Result.resolvePreviewFrameTarget(
          previewSelection,
          result,
          previewAppChannels,
          views1,
        );
        ({ view, frameSurface, appChannel } = previewFrameTarget);
        const tmp23Result5 = conjurePreviewFrameSurfaces;
        const tmp23Result6 = conjurePreviewSurface2;
        let id;
        const conjurePreviewGuildId = conjurePreviewSurface2.getConjurePreviewGuildId(project);
        if (view != null) {
          id = view.id;
        }
        if (id == null) {
          id = appChannel;
        }
        const conjurePreviewSurface = tmp23Result6.getConjurePreviewSurface(conjurePreviewGuildId, frameSurface, id);
        const tmp23Result7 = conjurePreviewSurface2;
        frameLaunchSteps.prefetchFrameLaunch(
          FrameLaunchTimingTypes.LaunchTrigger.CONJURE_PREVIEW_PREFETCH,
          prop,
          conjurePreviewSurface,
        );
        const tmp23Result8 = frameLaunchSteps;
      } else {
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
      }
    }
    obj8 = conjurePreviewSurface2;
  }
}
