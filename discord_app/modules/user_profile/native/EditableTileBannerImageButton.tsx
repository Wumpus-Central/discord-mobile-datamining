// discord_app/modules/user_profile/native/EditableTileBannerImageButton.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AvatarUtils from "../../../utils/AvatarUtils.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase.tsx";
import useDesaturatedUserColorValueDefault from "../../colors/useDesaturatedUserColorValue.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsx = fn(21).jsx;
const ColorUtils = fn(1089);
let closure_7 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileBannerImageButton.tsx");

export default function EditableTileBannerImageButtonBase(displayProfile) {
  displayProfile = displayProfile.displayProfile;
  ({ bannerChange, accessibilityValue, onPress, disabled } = displayProfile);
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const GifAutoPlay = UserSettings.GifAutoPlay;
  let previewBanner;
  if (displayProfile != null) {
    let tmp6 = !stateFromStores;
    if (!stateFromStores) {
      tmp6 = tmp4;
    }
    previewBanner = displayProfile.getPreviewBanner(bannerChange, tmp6, 600);
  }
  let primaryColor;
  if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  if (primaryColor == null) {
    primaryColor = closure_7;
  }
  const obj2 = { onPress, disabled, accessibilityLabel: null, accessibilityValue: null, children: null };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.string(util.t.yiRnNO);
  obj2.accessibilityValue = accessibilityValue;
  if (null != previewBanner) {
    const obj3 = { source: null, style: null, resizeMode: "cover" };
    const tmp8Result = FastImageDefault;
    obj3.source = AvatarUtils.makeSource(previewBanner);
    obj3.style = React3.absoluteFill;
    let tmp9Result = <tmp8Result source={null} style={null} resizeMode="cover" />;
    const tmpResult = AvatarUtils;
  } else {
    const obj4 = { style: null };
    const items1 = [React3.absoluteFill];
    const obj5 = { backgroundColor: useDesaturatedUserColorValueDefault(primaryColor).hex };
    items1[1] = obj5;
    obj4.style = items1;
    tmp9Result = <React4 style={null} />;
  }
  obj2.children = tmp9Result;
  return jsx(UserProfileEditableTileBaseDefault, {
    onPress,
    disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  });
}
