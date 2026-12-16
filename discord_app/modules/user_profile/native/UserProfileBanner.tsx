// discord_app/modules/user_profile/native/UserProfileBanner.tsx
import util from "../../../intl/index.native.tsx";
import AvatarUtils from "../../../utils/AvatarUtils.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import GifTagDefault from "GifTag.tsx";
import profile_customization_ProfileCustomizationUtils from "../../profile_customization/native/ProfileCustomizationUtils.tsx";
import BannerDefault from "../../profile_customization/native/Banner.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const BANNER_HEIGHT = fn(1071).BANNER_HEIGHT;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5310);
let closure_9 = createStyles.createStyles({
  bannerContainer: { position: "relative" },
  gifTag: { position: "absolute", left: 12, top: 12, right: "auto", bottom: "auto" },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileBanner.tsx");

export default function UserProfileBanner(user) {
  ({ displayProfile, style, bannerSafeArea } = user);
  if (bannerSafeArea === undefined) {
    bannerSafeArea = 0;
  }
  let bannerHeight = user.bannerHeight;
  if (bannerHeight === undefined) {
    bannerHeight = BANNER_HEIGHT;
  }
  ({ pendingBanner, disableInteraction, pendingAvatarSrc, pendingAccentColor, pendingThemeColors } = user);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  first = undefined;
  closure_1 = undefined;
  const tmp = closure_9();
  const GifAutoPlay = UserSettings.GifAutoPlay;
  const setting = GifAutoPlay.useSetting();
  [first, closure_1] = noop.useState(false);
  let tmp7 = setting;
  if (!setting) {
    tmp7 = first;
  }
  const userProfileBannerColor = profile_customization_ProfileCustomizationUtils.useUserProfileBannerColor({
    user: user.user,
    displayProfile,
    pendingAvatarSrc,
    pendingAccentColor,
    pendingThemeColors,
  });
  if (undefined !== pendingBanner) {
    let previewBanner;
    if (displayProfile != null) {
      previewBanner = displayProfile.getPreviewBanner(pendingBanner, tmp7, 600);
    }
    let bannerURL = previewBanner;
  } else if (displayProfile != null) {
    const obj = { canAnimate: tmp7, size: 600 };
    bannerURL = displayProfile.getBannerURL(obj);
  }
  let source = null;
  if (null != bannerURL) {
    source = AvatarUtils.makeSource(bannerURL);
    const tmp2Result3 = AvatarUtils;
  }
  const tmp2Result = profile_customization_ProfileCustomizationUtils;
  const obj2 = { style: tmp.bannerContainer, children: null };
  if (tmp2Result4.isAnimatedImageURL(bannerURL)) {
    if (!setting) {
      if (!disableInteraction) {
        const obj3 = {
          onPress: function handleToggleAnimation() {
            closure_1(!first);
          },
          accessibilityRole: "button",
          accessibilityLabel: null,
          children: null,
        };
        const intl = util.intl;
        obj3.accessibilityLabel = intl.string(util.t["3fzj/l"]);
        const obj4 = {
          style,
          bannerSource: source,
          backgroundColor: userProfileBannerColor,
          bannerSafeArea,
          bannerHeight,
        };
        let banner;
        if (displayProfile != null) {
          banner = displayProfile.banner;
        }
        items = [metroImportDefault(BannerDefault, obj4, banner)];
        let tmp14Result = null;
        if (!tmp7) {
          const obj5 = { style: tmp.gifTag };
          tmp14Result = metroImportDefault(GifTagDefault, obj5);
        }
        items[1] = tmp14Result;
        obj3.children = items;
        let tmp14Result1 = React5(Pressables.PressableOpacity, obj3);
      }
      obj2.children = tmp14Result1;
      return metroImportDefault(tmp15, obj2);
    }
  }
  let banner1;
  tmp2Result4 = AvatarUtils;
  if (displayProfile != null) {
    banner1 = displayProfile.banner;
  }
  tmp14Result1 = metroImportDefault(
    BannerDefault,
    { style, bannerSource: source, backgroundColor: userProfileBannerColor, bannerSafeArea, bannerHeight },
    banner1,
  );
}
