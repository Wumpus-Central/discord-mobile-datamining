// === Module 12310: frameRunsInBackground ===

// Module 12310 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data);
  if (allowConjureRunInBackground) {
    allowConjureRunInBackground = data.data.runsInBackground || data.data.audioRunsInBackground;
    const tmp = data.data.runsInBackground || data.data.audioRunsInBackground;
  }
  if (allowConjureRunInBackground) {
    allowConjureRunInBackground = allowConjureRunInBackground.allowConjureRunInBackground;
  }
  return allowConjureRunInBackground;
};