// discord_app/modules/user_profile/native/EditableTileAvatarButton.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import AvatarUtils from "../../../utils/AvatarUtils.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import RecentAvatarUtils from "../../recent_avatars/RecentAvatarUtils.tsx";
import SpinAnimationDefault from "SpinAnimation.tsx";
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const XLARGE_72 = fn(1188).AvatarSizes.XLARGE_72;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileAvatarButton.tsx");

export default function EditableTileAvatarButtonBase(disabled) {
  ({ user: discriminator, guildId, avatarChange, enableSpinAnimation } = disabled);
  ({ accessibilityValue, onPress } = disabled);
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
  const tmp6 = native.AVATAR_SIZE_MAP[XLARGE_72];
  const pendingAvatarSrc = RecentAvatarUtils.getPendingAvatarSrc({ userId: discriminator.id, image: avatarChange });
  if (null != pendingAvatarSrc) {
    const obj3 = { accessibilityLabel: null, accessibilityValue: null, onPress: null, disabled: null, children: null };
    const intl = util.intl;
    obj3.accessibilityLabel = intl.string(util.t.lqaIxI);
    obj3.accessibilityValue = accessibilityValue;
    obj3.onPress = onPress;
    obj3.disabled = disabled.disabled;
    if (setting) {
      setting = enableSpinAnimation;
    }
    const obj4 = { shouldAnimate: setting, children: null };
    const obj5 = { source: null, size: null };
    obj5.source = AvatarUtils.makeSource(pendingAvatarSrc);
    obj5.size = XLARGE_72;
    obj4.children = jsx(native.Avatar, { source: null, size: null });
    obj3.children = <tmp14 shouldAnimate={setting}>{null}</tmp14>;
    return (
      <tmp13 accessibilityLabel={null} accessibilityValue={null} onPress={null} disabled={null}>
        {null}
      </tmp13>
    );
  } else {
    if (null !== avatarChange) {
      const getAvatarURL = discriminator.getAvatarURL;
      let defaultAvatarURL = tmp8 ? getAvatarURL(undefined, tmp6, setting) : getAvatarURL(guildId, tmp6, setting);
    }
    ({ id, discriminator } = discriminator);
    defaultAvatarURL = AvatarUtils.getDefaultAvatarURL(id, discriminator);
    const tmpResult4 = AvatarUtils;
  }
  const obj2 = { userId: discriminator.id, image: avatarChange };
  const tmpResult = RecentAvatarUtils;
}
