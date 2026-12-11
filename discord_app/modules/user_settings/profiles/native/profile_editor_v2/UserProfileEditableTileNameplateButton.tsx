// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx
import utils from "../../../../collectibles/nameplates/utils.tsx";
import asyncRequireImpl from "../../../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";
import GuildMemberStore from "../../../../../stores/GuildMemberStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx",
);

export default function UserProfileEditableTileNameplateButton(disabled) {
  const user = disabled.user;
  const guildId = disabled.guildId;
  guildNameplate = undefined;
  let profilePreviewValue;
  items = [UserProfileSettingsStore, GuildMemberStore];
  const items1 = [guildId, user.id];
  const stateFromStoresObject = user(guildNameplate[4]).useStateFromStoresObject(
    items,
    () => {
      const obj = {
        pendingNameplate: UserProfileSettingsStore.getPendingChanges(guildId).pendingNameplate,
        guildNameplate: null,
      };
      let tmp2 = null;
      if (null != guildId) {
        const member = GuildMemberStore.getMember(guildId, user.id);
        let nameplate;
        if (member != null) {
          const collectibles = member.collectibles;
          if (collectibles != null) {
            nameplate = collectibles.nameplate;
          }
        }
        tmp2 = nameplate;
      }
      obj.guildNameplate = tmp2;
      return obj;
    },
    items1,
  );
  ({ pendingNameplate, guildNameplate } = stateFromStoresObject);
  let collectibles = user.collectibles;
  let nameplate;
  if (collectibles != null) {
    nameplate = collectibles.nameplate;
  }
  let tmp5 = pendingNameplate;
  if (undefined === pendingNameplate) {
    let tmp6 = nameplate;
    if (null != guildId) {
      tmp6 = guildNameplate;
    }
    tmp5 = tmp6;
  }
  guildNameplate = tmp5;
  let obj = user(guildNameplate[4]);
  profilePreviewValue = user(guildNameplate[5]).getProfilePreviewValue({
    userValue: nameplate,
    guildValue: guildNameplate,
    pendingValue: pendingNameplate,
    guildId,
  });
  const items2 = [profilePreviewValue];
  const memo = profilePreviewValue.useMemo(() => utils.getNameplateData(profilePreviewValue), items2);
  const obj3 = profilePreviewValue;
  const tmpResult = user(guildNameplate[5]);
  let skuId;
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  const items3 = [user, tmp5, guildId];
  const callback = obj3.useCallback(() => {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(16582, dependencyMap.paths), "Edit Nameplate", {
      user,
      currentNameplate: guildNameplate,
      guildId,
    });
  }, items3);
  const obj2 = {
    variant: "bar",
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const tmpResult4 = user(guildNameplate[7]);
  const intl = tmp(tmp2[12]).intl;
  obj2.accessibilityLabel = intl.string(user(guildNameplate[12]).t.x5CoXR);
  const tmp11 = guildId(guildNameplate[11]);
  const obj4 = { nameplatePreview: profilePreviewValue, productName: null, hasPendingSelection: null };
  const tmpResult5 = user(guildNameplate[13]);
  obj4.productName = user(guildNameplate[14]).getProductName(tmpResult4.useFetchCollectiblesProduct(skuId).product);
  obj4.hasPendingSelection = null != pendingNameplate;
  obj2.accessibilityValue = tmpResult5.getNameplateAccessibleValue(obj4);
  const tmpResult6 = user(guildNameplate[14]);
  obj2.children = jsx(user(guildNameplate[15]).NameplateDummyUserPreview, {
    width: 120,
    avatarSize: user(guildNameplate[16]).AvatarSizes.REFRESH_MEDIUM_32,
    nameplate: memo,
  });
  return (
    <tmp11
      variant="bar"
      onPress={callback}
      disabled={disabled.disabled}
      accessibilityLabel={null}
      accessibilityValue={null}
    >
      {null}
    </tmp11>
  );
}
