// discord_app/modules/conjure/create/conjurePendingCreateId.tsx
import size from "../../../../_runtime/metro/00002__.js";

let c0 = "pending:";
const result = size.fileFinishedImporting("modules/conjure/create/conjurePendingCreateId.tsx");

export const PENDING_CREATE_PREFIX = "pending:";
export function isPendingNativeCreateId(projectId) {
  return projectId.startsWith(c0);
}
