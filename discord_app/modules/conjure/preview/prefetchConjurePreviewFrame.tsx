// === Module 7677: prefetchConjurePreviewFrame ===

// Module 7677 (prefetchConjurePreviewFrame)
import conjurePreviewSurface2 from "conjurePreviewSurface" /* 7678 */;
import frameLaunchSteps from "frameLaunchSteps" /* 7680 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7686 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7669 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6935 */;

require = fn;
const isLaunched = fn(6938).isLaunched;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/prefetchConjurePreviewFrame.tsx");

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
    if (!isLaunched(obj6.getConjureBuilderPreviewFrame(prop))) {
      if (!flag) {
        let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
        if (integrationStatus == null) {
          integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(projectId);
        }
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
      }
      const conjurePreviewGuildId = conjurePreviewSurface2.getConjurePreviewGuildId(project);
      const tmp10Result = conjurePreviewSurface2;
      const conjurePreviewSurface = conjurePreviewSurface2.getConjurePreviewSurface(conjurePreviewGuildId);
      const tmp10Result3 = conjurePreviewSurface2;
      frameLaunchSteps.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.CONJURE_PREVIEW_PREFETCH, prop, conjurePreviewSurface);
      const tmp10Result4 = frameLaunchSteps;
    }
    obj6 = conjurePreviewSurface2;
  }
}