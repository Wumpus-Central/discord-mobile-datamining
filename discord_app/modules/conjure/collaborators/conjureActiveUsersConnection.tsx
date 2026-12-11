// discord_app/modules/conjure/collaborators/conjureActiveUsersConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/collaborators/conjureActiveUsersConnection.tsx");

export const activeUsersFrameHandlers = {
  active_users(userIds, projectId) {
    DispatcherDefault.dispatch({
      type: "CONJURE_ACTIVE_USERS_SET",
      projectId: projectId.projectId,
      userIds: userIds.user_ids,
    });
  },
};
