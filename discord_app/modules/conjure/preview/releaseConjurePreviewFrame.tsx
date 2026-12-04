// === Module 7811: releaseConjurePreviewFrame ===

// Module 7811 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7796 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 7812 */;
import leaveFrame from "leaveFrame" /* 7813 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1195 */;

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