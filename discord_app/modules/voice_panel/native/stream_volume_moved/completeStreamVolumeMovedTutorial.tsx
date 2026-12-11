// === Module 15826: completeStreamVolumeMovedTutorial ===

// Module 15826 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5074 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5088 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5273 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15825 */;
import size from "module_2" /* 2 */;

const hideStreamVolumeCoachmark = StreamVolumeMovedStore.hideStreamVolumeCoachmark;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/voice_panel/native/stream_volume_moved/completeStreamVolumeMovedTutorial.tsx");

export default function completeStreamVolumeMovedTutorial() {
  hideStreamVolumeCoachmark();
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE, { dismissAction: ContentDismissActionType.INDIRECT_ACTION });
};