// === Module 8023: releaseConjurePreviewFrame ===

// Module 8023 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 8024 */;
import leaveFrame from "leaveFrame" /* 8025 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/releaseConjurePreviewFrame.tsx");

export default function releaseConjurePreviewFrame(prop) {
  const conjureBuilderPreviewFrames = conjurePreviewSurface.getConjureBuilderPreviewFrames(prop);
  for (const item10013 of conjureBuilderPreviewFrames) {
    if (!frameRunsInBackgroundDefault(item10013, UnsyncedUserSettingsStore)) {
      let obj2 = leaveFrame;
      let leaveFrameResult = obj2.leaveFrame(item10013.id);
    }
    continue;
  }
};