// === Module 15476: completeStreamVolumeMovedTutorial ===

// Module 15476 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 4984 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 4997 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5183 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15475 */;
import size from "module_2" /* 2 */;

const hideStreamVolumeCoachmark = StreamVolumeMovedStore.hideStreamVolumeCoachmark;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/voice_panel/native/stream_volume_moved/completeStreamVolumeMovedTutorial.tsx");

export default function completeStreamVolumeMovedTutorial() {
  hideStreamVolumeCoachmark();
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE, { dismissAction: ContentDismissActionType.INDIRECT_ACTION });
};