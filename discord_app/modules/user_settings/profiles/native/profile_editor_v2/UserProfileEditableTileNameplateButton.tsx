// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx
import utils from "../../../../collectibles/nameplates/utils.tsx";
import asyncRequireImpl from "../../../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx",
);

export default function UserProfileEditableTileNameplateButton(disabled) {
  const user = disabled.user;
  let profilePreviewValue;
  items = [UserProfileSettingsStore];
  let stateFromStores = user(profilePreviewValue[3]).useStateFromStores(
    items,
    () => pendingChanges.getPendingChanges().pendingNameplate,
  );
  const collectibles = user.collectibles;
  let nameplate;
  if (collectibles != null) {
    nameplate = collectibles.nameplate;
  }
  let tmp5 = nameplate;
  if (undefined !== stateFromStores) {
    tmp5 = stateFromStores;
  }
  stateFromStores = tmp5;
  const obj = user(profilePreviewValue[3]);
  profilePreviewValue = user(profilePreviewValue[4]).getProfilePreviewValue({
    userValue: nameplate,
    pendingValue: stateFromStores,
  });
  const items1 = [profilePreviewValue];
  const memo = noop.useMemo(() => utils.getNameplateData(profilePreviewValue), items1);
  const tmpResult = user(profilePreviewValue[4]);
  let skuId;
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  const items2 = [user, tmp5];
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(16564, dependencyMap.paths), "Edit Nameplate", {
      user,
      currentNameplate: stateFromStores,
    });
  }, items2);
  const obj2 = {
    variant: "bar",
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const tmpResult4 = user(profilePreviewValue[6]);
  const intl = tmp(tmp2[11]).intl;
  obj2.accessibilityLabel = intl.string(user(profilePreviewValue[11]).t.x5CoXR);
  const tmp10 = stateFromStores(profilePreviewValue[10]);
  const obj4 = { nameplatePreview: profilePreviewValue, productName: null, hasPendingSelection: null };
  const tmpResult5 = user(profilePreviewValue[12]);
  obj4.productName = user(profilePreviewValue[13]).getProductName(
    tmpResult4.useFetchCollectiblesProduct(skuId).product,
  );
  obj4.hasPendingSelection = null != stateFromStores;
  obj2.accessibilityValue = tmpResult5.getNameplateAccessibleValue(obj4);
  const tmpResult6 = user(profilePreviewValue[13]);
  obj2.children = jsx(user(profilePreviewValue[14]).NameplateDummyUserPreview, {
    width: 120,
    avatarSize: user(profilePreviewValue[15]).AvatarSizes.REFRESH_MEDIUM_32,
    nameplate: memo,
  });
  return (
    <tmp10
      variant="bar"
      onPress={callback}
      disabled={disabled.disabled}
      accessibilityLabel={null}
      accessibilityValue={null}
    >
      {null}
    </tmp10>
  );
}
