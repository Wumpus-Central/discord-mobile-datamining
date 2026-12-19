// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerColorButton.tsx
import showCustomColorPickerActionSheetDefault from "../../../../color_picker/native/showCustomColorPickerActionSheet.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const jsx = fn(21).jsx;
const createStyles = fn(5299);
let obj2 = { preview: null };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.preview = {};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerColorButton.tsx",
);

export default function UserProfileEditableTileBannerColorButton(disabled) {
  const user = disabled.user;
  let automaticColor;
  let avatarColors;
  let tmp = closure_6();
  const tmp3 = automaticColor(avatarColors[5])(user, automaticColor(avatarColors[4])(user.id));
  const bannerColor = tmp3.bannerColor;
  automaticColor = tmp3.automaticColor;
  const tmp2 = automaticColor(avatarColors[4])(user.id);
  const obj = bannerColor(avatarColors[6]);
  const profileAvatarURL = bannerColor(avatarColors[7]).getProfileAvatarURL(user, undefined, tmp3.pendingAvatarSrc);
  avatarColors = obj.useAvatarColors(
    profileAvatarURL,
    automaticColor(avatarColors[8]).unsafe_rawColors.PRIMARY_530,
    false,
  );
  items = [automaticColor, avatarColors, bannerColor];
  const callback = noop.useCallback(() => {
    showCustomColorPickerActionSheetDefault({
      color: bannerColor,
      suggestedColors: avatarColors,
      onSelect(arg0) {
        let tmp = null;
        if (arg0 !== automaticColor) {
          tmp = arg0;
        }
        bannerColor(avatarColors[10]).setPendingChanges({ accentColor: tmp });
      },
      onDismiss() {},
    });
  }, items);
  const obj3 = {
    variant: "bar",
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const obj2 = bannerColor(avatarColors[7]);
  const intl = bannerColor(avatarColors[12]).intl;
  obj3.accessibilityLabel = intl.string(bannerColor(avatarColors[12]).t["/X3fkf"]);
  const tmp7 = automaticColor(avatarColors[11]);
  obj3.accessibilityValue = bannerColor(avatarColors[13]).int2hex(bannerColor);
  const obj5 = { style: null };
  const items1 = [tmp.preview];
  const obj6 = { backgroundColor: null };
  const obj4 = bannerColor(avatarColors[13]);
  obj6.backgroundColor = bannerColor(avatarColors[13]).int2hex(bannerColor);
  items1[1] = obj6;
  obj5.style = items1;
  obj3.children = <closure_4 style={null} />;
  return (
    <tmp7
      variant="bar"
      onPress={callback}
      disabled={disabled.disabled}
      accessibilityLabel={null}
      accessibilityValue={null}
    >
      {null}
    </tmp7>
  );
}
