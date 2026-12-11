// === Module 16572: EditableTileAvatarButton ===

// Module 16572 (EditableTileAvatarButton)
import initialize from "initialize" /* 504 */;
import util from "util" /* 1113 */;
import native from "native" /* 1188 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import UserSettings from "UserSettings" /* 5062 */;
import RecentAvatarUtils from "RecentAvatarUtils" /* 8709 */;
import SpinAnimationDefault from "SpinAnimation" /* 16537 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16567 */;
import UserProfileEditingAccessibilityUtils from "UserProfileEditingAccessibilityUtils" /* 16568 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileAvatarButton.tsx");

export default function EditableTileAvatarButtonBase(onPress) {
  ({ user, avatarChange, enableSpinAnimation } = onPress);
  if (enableSpinAnimation === undefined) {
    enableSpinAnimation = false;
  }
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const GifAutoPlay = UserSettings.GifAutoPlay;
  let setting = !stateFromStores;
  if (!stateFromStores) {
    setting = GifAutoPlay.useSetting();
  }
  const pendingAvatarSrc = RecentAvatarUtils.getPendingAvatarSrc({ userId: user.id, image: avatarChange });
  const AVATAR_SIZE_MAP = native.AVATAR_SIZE_MAP;
  if (null === avatarChange) {
    let defaultAvatarURL = AvatarUtils.getDefaultAvatarURL(user.id, user.discriminator);
    const tmpResult4 = AvatarUtils;
  } else {
    defaultAvatarURL = pendingAvatarSrc;
    if (pendingAvatarSrc == null) {
      defaultAvatarURL = tmp6;
    }
  }
  const obj3 = { accessibilityLabel: null, accessibilityValue: null, onPress: null, disabled: null, children: null };
  const obj2 = { userId: user.id, image: avatarChange };
  const tmpResult = RecentAvatarUtils;
  const intl = util.intl;
  obj3.accessibilityLabel = intl.string(util.t.lqaIxI);
  obj3.accessibilityValue = UserProfileEditingAccessibilityUtils.getAvatarAccessibleValue(avatarChange, user.avatar);
  obj3.onPress = onPress.onPress;
  obj3.disabled = onPress.disabled;
  const tmpResult5 = UserProfileEditingAccessibilityUtils;
  if (setting) {
    setting = enableSpinAnimation;
  }
  const obj4 = { shouldAnimate: setting, children: null };
  const obj5 = { source: null, size: null };
  obj5.source = AvatarUtils.makeSource(defaultAvatarURL);
  obj5.size = native.AvatarSizes.XLARGE_72;
  obj4.children = jsx(native.Avatar, { source: null, size: null });
  obj3.children = <tmp10 shouldAnimate={setting}>{null}</tmp10>;
  return <tmp9 accessibilityLabel={null} accessibilityValue={null} onPress={null} disabled={null}>{null}</tmp9>;
};