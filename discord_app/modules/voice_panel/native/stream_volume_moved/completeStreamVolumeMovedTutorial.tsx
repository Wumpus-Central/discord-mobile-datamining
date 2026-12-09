// === Module 15767: completeStreamVolumeMovedTutorial ===

// Module 15767 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5036 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5050 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5235 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15766 */;
import size from "module_2" /* 2 */;

const hideStreamVolumeCoachmark = StreamVolumeMovedStore.hideStreamVolumeCoachmark;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/voice_panel/native/stream_volume_moved/completeStreamVolumeMovedTutorial.tsx");

export default function completeStreamVolumeMovedTutorial() {
  hideStreamVolumeCoachmark();
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE, { dismissAction: ContentDismissActionType.INDIRECT_ACTION });
};