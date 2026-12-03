// === Module 19613: triggerIOSHaptic ===

// Module 19613 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5581 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11425 */;
import size from "module_2" /* 2 */;

const IS_IOS = MorphablePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/panels/morphable/native/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  if (IS_IOS) {
    const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};