// === Module 15656: openCheckpointFromLink ===

// Module 15656 (openCheckpointFromLink)
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5979 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6711 */;
import openCheckpoint from "openCheckpoint" /* 13210 */;
import size from "module_2" /* 2 */;

PostConnectionCallbackStore.addPostConnectionCallback;
const result = size.fileFinishedImporting("modules/checkpoint/openCheckpointFromLink.tsx");

export function openCheckpointFromLink() {
  addPostConnectionCallback(() => {
    if (obj.getIsCheckpointEnabled("openCheckpointFromLink")) {
      openCheckpoint.openCheckpoint("deep_link");
      const tmpResult = openCheckpoint;
    }
    obj = CheckpointExperiments;
  });
}