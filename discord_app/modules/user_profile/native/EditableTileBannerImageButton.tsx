// === Module 16622: EditableTileBannerImageButton ===

// Module 16622 (EditableTileBannerImageButton)
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import UserSettings from "UserSettings" /* 5068 */;
import FastImageDefault from "FastImage" /* 5958 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16614 */;
import useDesaturatedUserColorValueDefault from "useDesaturatedUserColorValue" /* 16623 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;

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
    const items1 = [React3.absoluteFill, ];
    const obj5 = { backgroundColor: useDesaturatedUserColorValueDefault(primaryColor).hex };
    items1[1] = obj5;
    obj4.style = items1;
    tmp9Result = <React4 style={null} />;
  }
  obj2.children = tmp9Result;
  return jsx(UserProfileEditableTileBaseDefault, { onPress, disabled, accessibilityLabel: null, accessibilityValue: null, children: null });
};