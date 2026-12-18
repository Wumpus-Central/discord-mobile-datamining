// === Module 7949: releaseConjurePreviewFrame ===

// Module 7949 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7928 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 7950 */;
import leaveFrame from "leaveFrame" /* 7951 */;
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