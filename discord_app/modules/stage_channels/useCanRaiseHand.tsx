// === Module 14162: useCanRaiseHand ===

// Module 14162 (useCanRaiseHand)
import PermissionStore from "PermissionStore" /* 5086 */;

const require = globalThis.__r;

const require = fn;
const Permissions = fn(1082).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/stage_channels/useCanRaiseHand.tsx");

export function useCanRaiseHand(id) {
  _require = id;
  items = [PermissionStore];
  return require("initialize").useStateFromStores(items, () => PermissionStore.can(Permissions.REQUEST_TO_SPEAK, closure_0));
}