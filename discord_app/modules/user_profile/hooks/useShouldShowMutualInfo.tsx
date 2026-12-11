// discord_app/modules/user_profile/hooks/useShouldShowMutualInfo.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import useIsUserProfileObfuscatedDefault from "useIsUserProfileObfuscated.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useShouldShowMutualInfo.tsx");

export default function useShouldShowMutualInfo(id) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp2 = useIsUserProfileObfuscatedDefault(id);
  return id !== id.id && !useIsUserProfileObfuscatedDefault(id);
}
export function getShouldShowMutualInfo(user, id, isUserProfileObfuscated) {
  let tmp = id !== user.id;
  if (tmp) {
    tmp = !isUserProfileObfuscated;
  }
  return tmp;
}
