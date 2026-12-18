// === Module 16112: completeStreamVolumeMovedTutorial ===

// Module 16112 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5163 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7858 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 16111 */;
import size from "module_2" /* 2 */;

const hideStreamVolumeCoachmark = StreamVolumeMovedStore.hideStreamVolumeCoachmark;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/voice_panel/native/stream_volume_moved/completeStreamVolumeMovedTutorial.tsx");

export default function completeStreamVolumeMovedTutorial() {
  hideStreamVolumeCoachmark();
  const result = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE, { dismissAction: ContentDismissActionType.INDIRECT_ACTION });
};