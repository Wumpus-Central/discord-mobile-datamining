// discord_app/modules/avatar/native/components/AddAvatarModal.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import discord_common_AnalyticsUtils from "../../../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import NavigatorHeader from "../../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import Navigator from "../../../../design/components/Navigator/native/Navigator.native.tsx";
import RecentAvatarUtils from "../../../recent_avatars/RecentAvatarUtils.tsx";
import VideoBackground from "../../../calls/native/VideoBackground.tsx";
import ProfilePendingImageUtils from "../../../profile_customization/ProfilePendingImageUtils.tsx";
import AddAvatarModalActionCreators from "../AddAvatarModalActionCreators.tsx";
import PresetAvatarSelect from "PresetAvatarSelect.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../user_profile/UserProfileSettingsStore.tsx";
import TextStyles from "../../../rebrand/native/TextStyles.tsx";

require = fn;
function AddAvatarScreen() {
  _slicedToArray = async function _handleSelectAvatar(noop) {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (noop === 1) {
        throw value;
      } else if (noop === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === dependencyMap) {
          if (noop === 1) {
            c3 = 3;
            throw value;
          } else if (noop === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp5;
            let base64;
            closure_128_1 = undefined;
            _require(false);
            const obj7 = { size };
            dependencyMap = 1;
            c3 = 1;
            const obj9 = { value: tmp2(6580).openImagePicker(obj7), done: false };
            return obj9;
          }
        } else if (noop === 1) {
          c3 = 3;
          throw value;
        } else if (noop === 2) {
          c3 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          base64 = value.base64;
          if (null == base64) {
            pendingImage = undefined;
            if (null != base64) {
              const obj11 = { imageUri: base64, description: null };
              const obj = tmp2(16541);
              obj11.description = tmp2(8720).generateAvatarDescription();
              pendingImage = obj.createPendingImage(obj11);
              const obj3 = tmp2(8720);
            }
            closure_128_1 = pendingImage;
            const obj12 = { avatar: closure_128_1 };
            tmp2(8715).setPendingChanges(obj12);
            const obj4 = tmp2(8715);
            let str = "set";
            if (null == closure_128_1) {
              str = "remove";
            }
            const result = tmp2(8717).announcePendingAvatarChange(str);
            closure_129_2(undefined);
            c3 = 3;
            const obj6 = tmp2(8717);
          }
          closure_129_0(true);
        }
      } catch (tmp42) {
        c3 = tmp;
        throw tmp42;
      }
    }
  };
  const tmp = closure_11();
  [tmp3, require] = noop.useState(false);
  const tmp4 = _slicedToArray(noop.useState(), 2);
  const selectedAvatar = tmp4[0];
  dependencyMap = tmp6;
  const bottom = selectedAvatar(1634)().bottom;
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  items = [UserProfileSettingsStore];
  const stateFromStores = initialize.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingAvatar);
  const defaultAvatar = PresetAvatarSelect.getDefaultAvatar(selectedAvatar);
  let pendingImage;
  if (null != defaultAvatar) {
    let obj3 = { imageUri: defaultAvatar.dataUri, description: null };
    const tmp9Result = ProfilePendingImageUtils;
    obj3.description = RecentAvatarUtils.generateAvatarDescription();
    pendingImage = tmp9Result.createPendingImage(obj3);
    const tmp9Result3 = RecentAvatarUtils;
  }
  if (pendingImage == null) {
    pendingImage = stateFromStores;
  }
  let source;
  if (defaultAvatar != null) {
    source = defaultAvatar.source;
  }
  if (source == null) {
    let imageUri;
    if (pendingImage != null) {
      imageUri = pendingImage.imageUri;
    }
    source = VideoBackground.memoizedImageSource(imageUri);
    const tmp9Result4 = VideoBackground;
  }
  const items1 = [tmp.container];
  let num = 16;
  if (bottom > 0) {
    num = bottom;
  }
  let obj4 = { style: items1, children: null };
  items1[1] = { paddingBottom: num };
  let obj5 = { style: tmp.headerContainer, children: null };
  let obj6 = { children: null };
  let obj7 = {
    style: tmp.title,
    accessibilityRole: "header",
    variant: "heading-xl/semibold",
    color: "mobile-text-heading-primary",
    children: null,
  };
  const intl = util.intl;
  obj7.children = intl.string(util.t.XQRWvR);
  const items2 = [closure_9(Text_Text.Text, obj7)];
  const obj8 = { style: tmp.subtitle, variant: "body-xs/medium", color: "text-default", children: null };
  const intl2 = util.intl;
  obj8.children = intl2.string(util.t.fH9TLT);
  items2[1] = closure_9(Text_Text.Text, obj8);
  obj6.children = items2;
  const items3 = [
    closure_10(View, obj6),
    closure_9(selectedAvatar(20416), {
      avatarSource: source,
      showPendingAvatar: null != pendingImage,
      onSelectAvatar: function handleSelectAvatar() {
        const self = this;
        const apply = closure_4.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      },
    }),
  ];
  let obj10 = { style: tmp.errorContainer, children: null };
  let obj11 = { style: tmp.errorText, children: null };
  if (stringResult) {
    const intl3 = util.intl;
    stringResult = intl3.string(util.t.XyLlVm);
  }
  obj11.children = stringResult;
  obj10.children = closure_9(native.LegacyText, obj11);
  items3[2] = closure_9(View, obj10);
  obj5.children = items3;
  const items4 = [
    closure_10(View, obj5),
    closure_9(selectedAvatar(20407), { onAvatarSelect: tmp4[1], selectedAvatar }),
  ];
  let obj12 = { style: tmp.buttonContainer, children: null };
  const obj13 = { text: null, grow: true, onPress: null, disabled: null };
  const intl4 = util.intl;
  obj13.text = intl4.string(util.t.PDTjLN);
  obj13.onPress = function onPress() {
    return AddAvatarModalActionCreators.handlePressNext(pendingImage, first);
  };
  obj13.disabled = null == pendingImage;
  obj12.children = closure_9(components_Button_Button.Button, obj13);
  items4[2] = closure_9(View, obj12);
  obj4.children = items4;
  return closure_10(View, obj4);
}
class AddAvatarModal {
  constructor() {
    memo = closure_5.useMemo(() => {
      let obj = { ADD_AVATAR: null };
      const obj2 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.AVATAR_UPLOAD,
        headerRight() {
          const obj = { text: null, onPress: null };
          const intl = closure_1_0(1113).intl;
          obj.text = intl.string(closure_1_0(1113).t["5Wxrcd"]);
          obj.onPress = function onPress() {
            return closure_1_0(dependencyMap[25]).showSkipAvatarModal();
          };
          return closure_1_9(closure_1_0(7914).HeaderActionButton, obj);
        },
        headerLeft() {
          return null;
        },
        headerTitle: NavigatorHeader.getHeaderNoTitle(),
        ignoreKeyboard: true,
        fullscreen: true,
        render() {
          return closure_1_9(closure_1_12, {});
        },
      };
      obj.ADD_AVATAR = obj2;
      return obj;
    }, []);
    return jsx(closure_0(closure_2[29]).Navigator, { screens: memo, initialRouteName: "ADD_AVATAR" });
  }
}
const View = fn(17).View;
const Constants = fn(1071);
({ UPLOAD_MEDIUM_SIZE: closure_8, Fonts, ModalAnimation } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  container: {
    flex: 1,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    justifyContent: "center",
    paddingTop: fn(6942).NAV_BAR_HEIGHT + 32,
    alignItems: "center",
  },
  headerContainer: { display: "flex", alignItems: "center" },
  buttonContainer: { marginHorizontal: 16, marginBottom: 16 },
  title: { marginBottom: 8, textAlign: "center" },
  subtitle: { textAlign: "center" },
  errorContainer: { alignSelf: "center", paddingTop: 24 },
  errorText: null,
};
const merged = Object.assign(TextStyles(Fonts.DISPLAY_MEDIUM, nativeDefault.unsafe_rawColors.RED_400, 12));
obj2.errorText = {};
let closure_11 = createStyles.createStyles(obj2);
AddAvatarModal.modalConfig = { animation: ModalAnimation.SLIDE_IN_OUT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/avatar/native/components/AddAvatarModal.tsx");

export default AddAvatarModal;
