// === Module 21379: isVoiceRecordingAllowedForUser ===

// Module 21379 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 16005 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2147 */;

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