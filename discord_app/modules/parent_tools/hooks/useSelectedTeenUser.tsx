// === Module 16918: useSelectedTeenUser ===

// Module 16918 (useSelectedTeenUser)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12579 */;
import UserStore from "UserStore" /* 1389 */;
import FamilyCenterControlledSettingsStore from "FamilyCenterControlledSettingsStore" /* 8339 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8336 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSelectedTeenUser.tsx");

export function useSelectedTeenUser() {
  _require = useIsParentExperienceDefault();
  items = [FamilyCenterStore, UserStore];
  return require("useStateFromStores").useStateFromStores(items, () => {
    if (closure_0) {
      const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
      let user;
      if (null !== selectedTeenId) {
        user = UserStore.getUser(selectedTeenId);
      }
      return user;
    } else {
      return UserStore.getCurrentUser();
    }
  });
}
export function useTeenUserForId(gifterUserId) {
  _require = gifterUserId;
  items = [UserStore];
  return require("useStateFromStores").useStateFromStores(items, () => {
    const user = UserStore.getUser(closure_0);
    return null != user ? user : undefined;
  });
}
export function useShouldLoadSettingsForSelectedTeenUser() {
  const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
  items = [FamilyCenterControlledSettingsStore];
  const stateFromStoresObject = selectedTeenId(563).useStateFromStoresObject(items, () => {
    let hasSettingsForUserResult = null != selectedTeenId;
    if (hasSettingsForUserResult) {
      hasSettingsForUserResult = FamilyCenterControlledSettingsStore.hasSettingsForUser(tmp);
    }
    return { hasLoadedSettings: hasSettingsForUserResult, isLoading: FamilyCenterControlledSettingsStore.isLoading };
  });
  const hasLoadedSettings = stateFromStoresObject.hasLoadedSettings;
  let tmp4 = null !== selectedTeenId;
  if (tmp4) {
    let tmp5 = !hasLoadedSettings;
    if (!hasLoadedSettings) {
      tmp5 = !tmp3;
    }
    tmp4 = tmp5;
  }
  return tmp4;
}
export function useHasLoadedSettingsForTeen(id1) {
  _require = id1;
  items = [FamilyCenterControlledSettingsStore];
  return require("useStateFromStores").useStateFromStores(items, () => {
    let hasSettingsForUserResult = null != closure_0;
    if (hasSettingsForUserResult) {
      hasSettingsForUserResult = FamilyCenterControlledSettingsStore.hasSettingsForUser(tmp);
    }
    return hasSettingsForUserResult;
  });
}