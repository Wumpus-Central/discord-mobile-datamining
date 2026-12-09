// === Module 14373: useIsVoiceChannelFull ===

// Module 14373 (useIsVoiceChannelFull)
import ChannelUtils from "ChannelUtils" /* 5812 */;
import GuildStore from "GuildStore" /* 5075 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import VoiceStateStore from "VoiceStateStore" /* 5409 */;

const require = globalThis.__r;

require = fn;
const Permissions = fn(1082).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_calls/useIsVoiceChannelFull.tsx");

export default function useIsVoiceChannelFull(arg0) {
  _require = arg0;
  items = [VoiceStateStore, GuildStore];
  return require("initialize").useStateFromStores(items, () => ChannelUtils.isChannelFull(closure_0, VoiceStateStore, GuildStore));
};
export function useIsVoiceChannelLocked(channel) {
  _require = channel;
  items = [PermissionStore];
  const items1 = [channel];
  return require("initialize").useStateFromStores(items, () => {
    let tmp2 = null == closure_0;
    if (!tmp2) {
      tmp2 = !PermissionStore.can(Permissions.CONNECT, tmp);
    }
    return tmp2;
  }, items1);
}