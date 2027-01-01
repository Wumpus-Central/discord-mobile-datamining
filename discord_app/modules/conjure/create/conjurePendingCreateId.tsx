// === Module 7988: conjurePendingCreateId ===

// Module 7988 (conjurePendingCreateId)
import size from "module_2" /* 2 */;

let c0 = "pending:";
const result = size.fileFinishedImporting("modules/conjure/create/conjurePendingCreateId.tsx");

export const PENDING_CREATE_PREFIX = "pending:";
export function isPendingNativeCreateId(projectId) {
  return projectId.startsWith(c0);
}