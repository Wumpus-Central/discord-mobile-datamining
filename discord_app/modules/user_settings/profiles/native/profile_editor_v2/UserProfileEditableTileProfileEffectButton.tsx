// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileProfileEffectButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const xs = nativeDefault.radii.xs;
const PX_12 = nativeDefault.space.PX_12;
const sum = 88 + xs;
const createStyles = fn(5244);
let obj2 = {
  profilePreviewContainer: {
    position: "absolute",
    top: PX_12,
    width: 60,
    height: sum,
    borderRadius: xs,
    overflow: "hidden",
  },
  emptyRing: null,
  sampleProfileImage: null,
  profileBorder: null,
};
let size = {
  position: "absolute",
  top: PX_12 - 2,
  width: 64,
  height: sum + 4,
  borderWidth: 2,
  borderStyle: "dotted",
  borderColor: nativeDefault.colors.BORDER_STRONG,
  borderRadius: xs + 2,
};
obj2.emptyRing = size;
obj2.sampleProfileImage = {
  position: "absolute",
  top: 0,
  width: "100%",
  aspectRatio: fn(8828).SAMPLE_PROFILE_ASPECT_RATIO,
};
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.borderWidth = 1;
obj3.borderColor = nativeDefault.colors.BORDER_MUTED;
obj3.borderRadius = xs;
obj2.profileBorder = obj3;
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileProfileEffectButton.tsx",
);

export default function UserProfileEditableTileProfileEffectButton(disabled) {
  const user = disabled.user;
  const guildId = disabled.guildId;
  let pendingProfileEffect;
  const tmp = closure_7();
  const themeContext = user(pendingProfileEffect[6]).useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj = user(pendingProfileEffect[6]);
  const obj2 = user(pendingProfileEffect[7]);
  let containerBackground = user(pendingProfileEffect[8]).useToken(
    guildId(pendingProfileEffect[4]).colors.BACKGROUND_SURFACE_HIGH,
  );
  if (null != primaryColor) {
    containerBackground = obj2.useUserProfileColors({ theme, primaryColor, secondaryColor }).containerBackground;
  }
  const obj3 = user(pendingProfileEffect[8]);
  const userProfileEffect = user(pendingProfileEffect[9]).useUserProfileEffect({ user });
  const tmp2Result = user(pendingProfileEffect[9]);
  const userProfileEffect1 = user(pendingProfileEffect[9]).useUserProfileEffect({ user, guildId });
  const tmp2Result7 = user(pendingProfileEffect[9]);
  pendingProfileEffect = user(pendingProfileEffect[9]).useProfileEffectSettings(guildId).pendingProfileEffect;
  let tmp8 = userProfileEffect1;
  if (undefined !== pendingProfileEffect) {
    tmp8 = pendingProfileEffect;
  }
  pendingProfileEffect = tmp8;
  const tmp2Result8 = user(pendingProfileEffect[9]);
  const profilePreviewValue = user(pendingProfileEffect[9]).getProfilePreviewValue({
    userValue: userProfileEffect,
    guildValue: userProfileEffect1,
    pendingValue: pendingProfileEffect,
    guildId,
  });
  const tmp2Result9 = user(pendingProfileEffect[9]);
  let skuId;
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  items = [user, tmp8, guildId];
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(16625, dependencyMap.paths), "Profile Effect", {
      user,
      currentProfileEffect: pendingProfileEffect,
      guildId,
    });
  }, items);
  const obj4 = {
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const tmp2Result10 = user(pendingProfileEffect[10]);
  const intl = tmp2(tmp3[15]).intl;
  obj4.accessibilityLabel = intl.string(user(pendingProfileEffect[15]).t.wR5wOo);
  const tmp5Result = guildId(pendingProfileEffect[14]);
  const obj5 = { profileEffectPreview: profilePreviewValue, productName: null, hasPendingSelection: null };
  const tmp2Result11 = user(pendingProfileEffect[16]);
  obj5.productName = user(pendingProfileEffect[17]).getProductName(
    tmp2Result10.useFetchCollectiblesProduct(skuId).product,
  );
  obj5.hasPendingSelection = null != pendingProfileEffect;
  obj4.accessibilityValue = tmp2Result11.getProfileEffectAccessibleValue(obj5);
  let tmp14 = null == profilePreviewValue;
  if (tmp14) {
    const obj6 = { style: tmp.emptyRing };
    tmp14 = closure_5(closure_4, obj6);
  }
  const items1 = [tmp14];
  const obj7 = {
    style: null,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items2 = [tmp.profilePreviewContainer, { backgroundColor: containerBackground }];
  obj7.style = items2;
  const obj8 = { source: null, style: null, resizeMode: "cover" };
  const obj9 = { uri: null };
  const tmp2Result12 = user(pendingProfileEffect[17]);
  obj9.uri = guildId(pendingProfileEffect[19]);
  obj8.source = obj9;
  obj8.style = tmp.sampleProfileImage;
  const items3 = [
    closure_5(guildId(pendingProfileEffect[18]), obj8),
    closure_5(closure_4, { style: tmp.profileBorder }),
  ];
  let skuId1;
  if (profilePreviewValue != null) {
    skuId1 = profilePreviewValue.skuId;
  }
  let tmp18Result = null != skuId1;
  if (tmp18Result) {
    const obj11 = { skuId: profilePreviewValue.skuId, useThumbnail: true };
    tmp18Result = closure_5(tmp5(tmp3[20]), obj11);
  }
  items3[2] = tmp18Result;
  obj7.children = items3;
  items1[1] = closure_6(closure_4, obj7);
  obj4.children = items1;
  return closure_6(tmp5Result, obj4);
}
