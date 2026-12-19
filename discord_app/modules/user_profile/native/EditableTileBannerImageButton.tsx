// === Module 16934: EditableTileBannerImageButton ===

// Module 16934 (EditableTileBannerImageButton)
import initialize from "initialize" /* 504 */;
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import util from "util" /* 1114 */;
import AvatarUtils from "AvatarUtils" /* 1418 */;
import UserSettings from "UserSettings" /* 5127 */;
import FastImageDefault from "FastImage" /* 6023 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16923 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileBannerImageButton.tsx");

export default function EditableTileBannerImageButtonBase(displayProfile) {
  displayProfile = displayProfile.displayProfile;
  ({ bannerChange, bannerColor, accessibilityValue, onPress, disabled } = displayProfile);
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
  const obj2 = { onPress, disabled, accessibilityLabel: null, accessibilityValue: null, children: null };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.string(util.t.yiRnNO);
  obj2.accessibilityValue = accessibilityValue;
  if (null != previewBanner) {
    const obj3 = { source: null, style: null, resizeMode: "cover" };
    const tmp8Result = FastImageDefault;
    obj3.source = AvatarUtils.makeSource(previewBanner);
    obj3.style = React3.absoluteFill;
    let tmp7Result = <tmp8Result source={null} style={null} resizeMode="cover" />;
    const tmpResult = AvatarUtils;
  } else {
    const obj4 = { style: null };
    const items1 = [React3.absoluteFill, ];
    const obj5 = { backgroundColor: utils_ColorUtils.int2hex(bannerColor) };
    items1[1] = obj5;
    obj4.style = items1;
    tmp7Result = <React4 style={null} />;
    const tmpResult2 = utils_ColorUtils;
  }
  obj2.children = tmp7Result;
  return jsx(UserProfileEditableTileBaseDefault, { onPress, disabled, accessibilityLabel: null, accessibilityValue: null, children: null });
};