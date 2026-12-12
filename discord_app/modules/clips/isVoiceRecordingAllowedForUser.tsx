// discord_app/modules/clips/isVoiceRecordingAllowedForUser.tsx
import isClipsEnabled from "isClipsEnabled.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import ClipsStore from "ClipsStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/clips/isVoiceRecordingAllowedForUser.tsx");

export function isVoiceRecordingAllowedForUser(id) {
  if (id === AuthenticationStore.getId()) {
    let isClipsEnabledResult = isClipsEnabled.isClipsEnabled();
  } else {
    isClipsEnabledResult = ClipsStore.isVoiceRecordingAllowedForUser(id);
  }
  return isClipsEnabledResult;
}
