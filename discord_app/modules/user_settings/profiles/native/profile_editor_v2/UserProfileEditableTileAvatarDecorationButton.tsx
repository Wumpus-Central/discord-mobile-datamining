// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import avatar_decorations_AvatarDecorationUtils from "../../../../collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const XLARGE_72 = fn(1189).AvatarSizes.XLARGE_72;
const sum = fn(1189).AVATAR_SIZE_MAP[XLARGE_72] + 2 * nativeDefault.space.PX_8;
const createStyles = fn(5396);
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
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx",
);

export default function UserProfileEditableTileAvatarDecorationButton(disabled) {
  const user = disabled.user;
  const guildId = disabled.guildId;
  let analyticsLocations;
  analyticsLocations = guildId(analyticsLocations[6])().analyticsLocations;
  const tmp = closure_8();
  const userAvatarDecoration = user(analyticsLocations[7]).useUserAvatarDecoration({ user });
  const obj = user(analyticsLocations[7]);
  const userAvatarDecoration1 = user(analyticsLocations[7]).useUserAvatarDecoration({ user, guildId });
  const obj2 = user(analyticsLocations[7]);
  const pendingAvatarDecoration = user(analyticsLocations[7]).useAvatarDecorationSettings(
    guildId,
  ).pendingAvatarDecoration;
  closure_5 = tmp7;
  const obj3 = user(analyticsLocations[7]);
  const tmp8 = guildId(analyticsLocations[8]);
  const tmp8Result = tmp8(
    user(analyticsLocations[7]).getProfilePreviewValue({
      userValue: userAvatarDecoration,
      guildValue: userAvatarDecoration1,
      pendingValue: pendingAvatarDecoration,
      guildId,
    }),
  );
  const obj4 = user(analyticsLocations[7]);
  let skuId;
  if (tmp8Result != null) {
    skuId = tmp8Result.skuId;
  }
  items = [
    user,
    guildId,
    undefined !== pendingAvatarDecoration,
    pendingAvatarDecoration,
    userAvatarDecoration1,
    analyticsLocations,
  ];
  const callback = userAvatarDecoration1.useCallback(() => {
    const result = avatar_decorations_AvatarDecorationUtils.openAvatarDecorationActionSheet({
      user,
      guildId,
      currentAvatarDecoration: closure_5 ? pendingAvatarDecoration : userAvatarDecoration1,
      analyticsLocations,
      isUserProfileEditingRefresh: true,
    });
  }, items);
  const obj6 = {
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const obj5 = user(analyticsLocations[9]);
  const intl = tmp4(tmp3[12]).intl;
  obj6.accessibilityLabel = intl.string(user(analyticsLocations[12]).t["7v0T9P"]);
  const tmp2Result = guildId(analyticsLocations[11]);
  const obj7 = { avatarDecorationPreview: tmp8Result, productName: null, hasPendingSelection: null };
  const tmp4Result = user(analyticsLocations[13]);
  obj7.productName = user(analyticsLocations[14]).getProductName(obj5.useFetchCollectiblesProduct(skuId).product);
  obj7.hasPendingSelection = null != pendingAvatarDecoration;
  obj6.accessibilityValue = tmp4Result.getAvatarDecorationAccessibleValue(obj7);
  let tmp14 = null == tmp8Result;
  if (tmp14) {
    const obj8 = { style: tmp.emptyRing };
    tmp14 = closure_5(pendingAvatarDecoration, obj8);
  }
  const items1 = [tmp14];
  const tmp4Result2 = user(analyticsLocations[14]);
  items1[1] = closure_5(user(analyticsLocations[3]).Avatar, {
    source: guildId(analyticsLocations[15]),
    avatarDecoration: tmp8Result,
    size: XLARGE_72,
    animate: false,
  });
  obj6.children = items1;
  return closure_6(tmp2Result, obj6);
}
