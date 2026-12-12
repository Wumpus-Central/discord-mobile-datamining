// === Module 20070: triggerIOSHaptic ===

// Module 20070 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5673 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11685 */;
import size from "module_2" /* 2 */;

const IS_IOS = MorphablePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/panels/morphable/native/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  if (IS_IOS) {
    const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};