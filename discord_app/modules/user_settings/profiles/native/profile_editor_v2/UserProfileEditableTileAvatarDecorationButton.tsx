// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import avatar_decorations_AvatarDecorationUtils from "../../../../collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const XLARGE_72 = fn(1188).AvatarSizes.XLARGE_72;
const sum = fn(1188).AVATAR_SIZE_MAP[XLARGE_72] + 2 * nativeDefault.space.PX_8;
const createStyles = fn(5238);
let obj2 = { emptyRing: null };
let size = {
  position: "absolute",
  width: sum,
  height: sum,
  borderWidth: 2,
  borderStyle: "dotted",
  borderColor: nativeDefault.colors.BORDER_NORMAL,
  borderRadius: nativeDefault.radii.round,
};
obj2.emptyRing = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx",
);

export default function UserProfileEditableTileAvatarDecorationButton(disabled) {
  const user = disabled.user;
  let analyticsLocations;
  let stateFromStores;
  analyticsLocations = analyticsLocations(stateFromStores[7])().analyticsLocations;
  const tmp = closure_9();
  items = [UserProfileSettingsStore];
  stateFromStores = user(stateFromStores[8]).useStateFromStores(
    items,
    () => pendingChanges.getPendingChanges().pendingAvatarDecoration,
  );
  const obj = user(stateFromStores[8]);
  const userAvatarDecoration = user(stateFromStores[9]).useUserAvatarDecoration({ user });
  let tmp7 = userAvatarDecoration;
  if (undefined !== stateFromStores) {
    tmp7 = stateFromStores;
  }
  stateFromStores = tmp7;
  const obj2 = user(stateFromStores[9]);
  const tmp2Result = analyticsLocations(stateFromStores[10]);
  const tmp2ResultResult = tmp2Result(
    user(stateFromStores[9]).getProfilePreviewValue({ userValue: userAvatarDecoration, pendingValue: stateFromStores }),
  );
  const tmp4Result = user(stateFromStores[9]);
  let skuId;
  if (tmp2ResultResult != null) {
    skuId = tmp2ResultResult.skuId;
  }
  const items1 = [user, tmp7, analyticsLocations];
  const callback = noop.useCallback(() => {
    const result = avatar_decorations_AvatarDecorationUtils.openAvatarDecorationActionSheet({
      user,
      currentAvatarDecoration: stateFromStores,
      analyticsLocations,
    });
  }, items1);
  const obj3 = {
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const tmp4Result4 = user(stateFromStores[11]);
  const intl = tmp4(tmp3[14]).intl;
  obj3.accessibilityLabel = intl.string(user(stateFromStores[14]).t["7v0T9P"]);
  const tmp2Result2 = analyticsLocations(stateFromStores[13]);
  const obj4 = { avatarDecorationPreview: tmp2ResultResult, productName: null, hasPendingSelection: null };
  const tmp4Result5 = user(stateFromStores[15]);
  obj4.productName = user(stateFromStores[16]).getProductName(tmp4Result4.useFetchCollectiblesProduct(skuId).product);
  obj4.hasPendingSelection = null != stateFromStores;
  obj3.accessibilityValue = tmp4Result5.getAvatarDecorationAccessibleValue(obj4);
  let tmp14 = null == tmp2ResultResult;
  if (tmp14) {
    const obj5 = { style: tmp.emptyRing };
    tmp14 = closure_6(View, obj5);
  }
  const items2 = [tmp14];
  const tmp4Result6 = user(stateFromStores[16]);
  items2[1] = closure_6(user(stateFromStores[4]).Avatar, {
    source: analyticsLocations(stateFromStores[17]),
    avatarDecoration: tmp2ResultResult,
    size: XLARGE_72,
    animate: false,
  });
  obj3.children = items2;
  return closure_7(tmp2Result2, obj3);
}
