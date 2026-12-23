// discord_app/modules/user_profile/hooks/usePendingAvatarDecoration.tsx
import UserProfileSettingsActionCreators from "../UserProfileSettingsActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({ useCallback: c2, useRef: c3 } = noop);
const result = size.fileFinishedImporting("modules/user_profile/hooks/usePendingAvatarDecoration.tsx");

export default function usePendingAvatarDecoration(user) {
  user = user.user;
  const guildId = user.guildId;
  let ref;
  items = [UserProfileSettingsStore];
  const stateFromStores = user(guildId[3]).useStateFromStores(
    items,
    () => UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration,
  );
  let obj = user(guildId[3]);
  const items1 = [GuildMemberStore];
  const stateFromStores1 = user(guildId[3]).useStateFromStores(items1, () => {
    let member = null;
    if (null != guildId) {
      member = GuildMemberStore.getMember(tmp, user.id);
    }
    return member;
  });
  if (null != guildId) {
    let skuId1;
    if (stateFromStores1 != null) {
      const avatarDecoration2 = stateFromStores1.avatarDecoration;
      if (avatarDecoration2 != null) {
        skuId1 = avatarDecoration2.skuId;
      }
    }
    let selectedSkuId = skuId1;
  } else {
    const avatarDecoration = user.avatarDecoration;
    if (avatarDecoration != null) {
      selectedSkuId = avatarDecoration.skuId;
    }
  }
  ref = closure_3(null);
  const items2 = [guildId];
  const items3 = [guildId];
  const selectAvatarDecoration = ref((avatarDecoration) => {
    if (null != ref.current) {
      let pendingAvatarDecoration = ref.current.initialValue;
    } else {
      pendingAvatarDecoration = UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration;
    }
    UserProfileSettingsActionCreators.setPendingChanges({ guildId, avatarDecoration });
    const obj2 = { guildId, avatarDecoration };
    ref.current = {
      initialValue: pendingAvatarDecoration,
      lastSelection: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration,
    };
    const obj3 = {
      initialValue: pendingAvatarDecoration,
      lastSelection: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration,
    };
  }, items2);
  const items4 = [guildId];
  const revertSelection = ref(() => {
    const current = ref.current;
    ref.current = null;
    if (null != current) {
      const lastSelection = current.lastSelection;
      const pendingAvatarDecoration = UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration;
      if (undefined !== pendingAvatarDecoration) {
        if (undefined !== lastSelection) {
          let skuId;
          if (pendingAvatarDecoration != null) {
            skuId = pendingAvatarDecoration.skuId;
          }
          let skuId1;
          if (lastSelection != null) {
            skuId1 = lastSelection.skuId;
          }
          let tmp3 = skuId === skuId1;
        }
        if (tmp3) {
          const obj2 = { guildId, avatarDecoration: current.initialValue };
          UserProfileSettingsActionCreators.setPendingChanges(obj2);
        }
      }
      tmp3 = pendingAvatarDecoration === lastSelection;
    }
  }, items3);
  const applySelection = ref((avatarDecoration) => {
    closure_2.current = null;
    if (null != avatarDecoration) {
      const obj2 = { guildId, avatarDecoration };
      UserProfileSettingsActionCreators.setPendingChanges(obj2);
    }
  }, items4);
  if (undefined !== stateFromStores) {
    let skuId2;
    if (stateFromStores != null) {
      skuId2 = stateFromStores.skuId;
    }
    selectedSkuId = skuId2;
  }
  return { selectedSkuId, selectAvatarDecoration, applySelection, revertSelection };
}
