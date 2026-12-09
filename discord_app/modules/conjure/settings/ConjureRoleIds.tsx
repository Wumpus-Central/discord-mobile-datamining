// discord_app/modules/conjure/settings/ConjureRoleIds.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/settings/ConjureRoleIds.tsx");

export function haveSameRoleIds(items, roleIds) {
  set = new Set(items);
  return set.size === roleIds.length && roleIds.every((item) => set.has(item));
}
