// discord_app/modules/user_settings/phoenix_launch/PhoenixRolloutOwner.tsx
import MultiAccountStore from "../../multi_account/MultiAccountStore.tsx";

const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixRolloutOwner.tsx");

export function hasRolloutOwnerLeft(ownerId, arg1) {
  closure_0 = ownerId;
  closure_1 = arg1;
  const users = MultiAccountStore.getUsers();
  let someResult = users.some((id) => id.id === closure_1);
  if (someResult) {
    const validUsers = MultiAccountStore.getValidUsers();
    someResult = !validUsers.some((id) => id.id === closure_0);
  }
  return someResult;
}
