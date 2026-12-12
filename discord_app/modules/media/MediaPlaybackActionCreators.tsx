// discord_app/modules/media/MediaPlaybackActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/media/MediaPlaybackActionCreators.tsx");

export function setMediaPlaybackRate(arr, VOICE_MESSAGE) {
  DispatcherDefault.dispatch({ type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: arr, playbackType: VOICE_MESSAGE });
}
export function setMediaPlaybackPosition(cacheKey, position, duration) {
  DispatcherDefault.dispatch({ type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey, position, duration });
}
