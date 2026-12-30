// === Module 15690: conjureActiveUsersConnection ===

// Module 15690 (conjureActiveUsersConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/collaborators/conjureActiveUsersConnection.tsx");

export const activeUsersFrameHandlers = {
  active_users(userIds, projectId) {
    DispatcherDefault.dispatch({ type: "CONJURE_ACTIVE_USERS_SET", projectId: projectId.projectId, userIds: userIds.user_ids });
  }
};