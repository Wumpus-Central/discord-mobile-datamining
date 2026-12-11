// === Module 14998: SortableHaptics ===

// Module 14998 (SortableHaptics)
import HapticUtils from "HapticUtils" /* 5670 */;
import debounce from "debounce" /* 551 */;

require = fn;
let closure_2 = debounce(fn(5670).triggerHapticFeedback, 16);
const size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableHaptics.native.tsx");

export function longPressHaptic() {
  const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
}
export function dragAndDropHaptic(end) {
  if ("start" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_START);
    closure_2.flush();
  } else if ("move" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_MOVE);
  } else if ("end" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_END);
    closure_2.flush();
  }
}