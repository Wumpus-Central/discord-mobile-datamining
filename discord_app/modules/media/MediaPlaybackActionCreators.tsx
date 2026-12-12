// === Module 16526: MediaPlaybackActionCreators ===

// Module 16526 (MediaPlaybackActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media/MediaPlaybackActionCreators.tsx");

export function setMediaPlaybackRate(arr, VOICE_MESSAGE) {
  DispatcherDefault.dispatch({ type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: arr, playbackType: VOICE_MESSAGE });
}
export function setMediaPlaybackPosition(cacheKey, position, duration) {
  DispatcherDefault.dispatch({ type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey, position, duration });
}