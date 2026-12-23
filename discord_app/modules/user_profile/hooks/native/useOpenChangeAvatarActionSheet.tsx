// discord_app/modules/user_profile/hooks/native/useOpenChangeAvatarActionSheet.tsx
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ProfileCustomizationUtils from "../../../profile_customization/ProfileCustomizationUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/hooks/native/useOpenChangeAvatarActionSheet.tsx");

export default function useOpenChangeAvatarActionSheet(user) {
  user = user.user;
  const guildId = user.guildId;
  const analyticsLocations = user.analyticsLocations;
  const isTryItOut = user.isTryItOut;
  let flag = user.isUserProfileEditingRefresh;
  if (flag === undefined) {
    flag = false;
  }
  let showAnimatedAvatarUpsell;
  let pendingAvatar;
  setPendingAvatar = undefined;
  let avatar;
  let avatarDecoration;
  let handleUploadAvatarSelect;
  const canUseAnimatedAvatarResult = guildId(analyticsLocations[2]).canUseAnimatedAvatar(user);
  let tmp4 = !canUseAnimatedAvatarResult;
  if (!canUseAnimatedAvatarResult) {
    tmp4 = !isTryItOut;
  }
  showAnimatedAvatarUpsell = tmp4;
  const tmp5 = guildId(analyticsLocations[3])({ isTryItOut, analyticsLocations, guildId });
  pendingAvatar = tmp5.pendingAvatar;
  ({ pendingAvatarDecoration, setPendingAvatar } = tmp5);
  let obj = guildId(analyticsLocations[2]);
  items = [flag];
  const items1 = [guildId, user.id];
  const stateFromStores = user(analyticsLocations[4]).useStateFromStores(
    items,
    () => {
      let member = null;
      if (null != guildId) {
        member = GuildMemberStore.getMember(tmp, user.id);
      }
      return member;
    },
    items1,
  );
  if (null != guildId) {
    let avatar1;
    if (stateFromStores != null) {
      avatar1 = stateFromStores.avatar;
    }
    avatar = avatar1;
  } else {
    avatar = user.avatar;
  }
  if (null != guildId) {
    let avatarDecoration1;
    if (stateFromStores != null) {
      avatarDecoration1 = stateFromStores.avatarDecoration;
    }
    avatarDecoration = avatarDecoration1;
  } else {
    avatarDecoration = user.avatarDecoration;
  }
  if (undefined !== pendingAvatarDecoration) {
    avatarDecoration = pendingAvatarDecoration;
  }
  const tmp9 = guildId(analyticsLocations[5])({ isTryItOut, analyticsLocations, guildId });
  handleUploadAvatarSelect = tmp9;
  const items2 = [
    user,
    guildId,
    analyticsLocations,
    pendingAvatar,
    avatar,
    setPendingAvatar,
    tmp9,
    tmp4,
    avatarDecoration,
    isTryItOut,
    flag,
  ];
  return isTryItOut.useCallback(() => {
    let obj2 = {
      showAnimatedAvatarUpsell,
      handleRemoveAvatarSelect: function removeAvatar() {
        guildId(analyticsLocations[6]).hideActionSheet();
        setPendingAvatar(null);
      },
      handleUploadAvatarSelect,
      handleUploadGIFAvatarSelect: function uploadAvatarGIF() {
        guildId(analyticsLocations[6]).hideActionSheet();
        const obj = guildId(analyticsLocations[6]);
        const obj3 = { profileAssetType: null, selectionContext: null, guildId: null };
        const obj2 = guildId(analyticsLocations[6]);
        obj3.profileAssetType = user(analyticsLocations[10]).ProfileAssetType.AVATAR;
        const GIFSelectionContext = user(analyticsLocations[10]).GIFSelectionContext;
        obj3.selectionContext = isTryItOut ? GIFSelectionContext.PROFILE_TRY_IT_OUT : GIFSelectionContext.PROFILE_EDIT;
        obj3.guildId = guildId;
        obj2.openLazy(
          user(analyticsLocations[8])(analyticsLocations[9], analyticsLocations.paths),
          "Select GIF Avatar",
          obj3,
        );
      },
      handleEditAvatarDecorationSelect: null,
      showRemoveAvatar: null,
      guildId: null,
      analyticsLocations: null,
    };
    let editAvatarDecoration;
    let obj = ActionSheetActionCreatorsDefault;
    if (!isTryItOut) {
      editAvatarDecoration = function editAvatarDecoration() {
        const result = user(analyticsLocations[11]).openAvatarDecorationActionSheet({
          user,
          guildId,
          currentAvatarDecoration,
          analyticsLocations,
          isUserProfileEditingRefresh,
        });
      };
    }
    obj2.handleEditAvatarDecorationSelect = editAvatarDecoration;
    const tmp3 = asyncRequireImpl(17018, dependencyMap.paths);
    obj2.showRemoveAvatar = ProfileCustomizationUtils.showRemoveAvatar(pendingAvatar, avatar);
    obj2.guildId = guildId;
    obj2.analyticsLocations = analyticsLocations;
    obj.openLazy(tmp3, "Change Avatar", obj2);
    const tmp2Result = ProfileCustomizationUtils;
  }, items2);
}
