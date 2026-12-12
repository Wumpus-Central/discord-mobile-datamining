// === Module 18790: useCanInviteMembers ===

// Module 18790 (useCanInviteMembers)
import ChannelStore from "ChannelStore" /* 5093 */;
import PermissionStore from "PermissionStore" /* 5176 */;

const require = globalThis.__r;

const require = fn;
const Permissions = fn(1082).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useCanInviteMembers.tsx");

export function useCanInviteMembers(id) {
  _require = id;
  items = [ChannelStore, PermissionStore];
  const items1 = [id];
  return require("useStateFromStores").useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(closure_0);
    let canResult = null != channel;
    if (canResult) {
      canResult = PermissionStore.can(Permissions.CONNECT, channel);
    }
    if (canResult) {
      canResult = PermissionStore.can(Permissions.CREATE_INSTANT_INVITE, channel);
    }
    return canResult;
  }, items1);
}