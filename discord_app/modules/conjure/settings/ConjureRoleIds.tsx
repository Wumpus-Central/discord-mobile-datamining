// === Module 19011: ConjureRoleIds ===

// Module 19011 (ConjureRoleIds)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/ConjureRoleIds.tsx");

export function haveSameRoleIds(items, roleIds) {
  set = new Set(items);
  return set.size === roleIds.length && roleIds.every((item) => set.has(item));
}