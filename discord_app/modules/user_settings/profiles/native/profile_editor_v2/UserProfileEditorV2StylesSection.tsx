// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import EditableTileGroup from "../../../../user_profile/native/EditableTileGroup.tsx";
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton.tsx";
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton.tsx";
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const constants = fn(1081).ProfileCustomizationSubsection;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  container: {
    paddingHorizontal: fn(7679).PROFILE_SIDE_PADDING,
    paddingTop: nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_24,
  },
};
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx",
);

export default function UserProfileEditorV2StylesSection(editingDisabled) {
  editingDisabled = editingDisabled.editingDisabled;
  const tmp = closure_9();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp6 = null;
  if (null != stateFromStores) {
    tmp6 = null;
    if (tmp5 !== constants.GUILD) {
      const obj2 = { style: tmp.container, children: null };
      const obj3 = { heading: null, children: null };
      const intl = util.intl;
      obj3.heading = intl.string(util.t["50Nwpc"]);
      const obj4 = { user: stateFromStores, disabled: editingDisabled };
      const items1 = [metroImportDefault(UserProfileEditableTileAvatarButtonDefault, obj4)];
      const obj5 = { user: stateFromStores, disabled: editingDisabled };
      items1[1] = metroImportDefault(UserProfileEditableTileAvatarDecorationButtonDefault, obj5);
      obj3.children = items1;
      const items2 = [React5(EditableTileGroup.EditableTileGroup, obj3)];
      const obj6 = { heading: null, showNitroIcon: true, children: null };
      const intl2 = util.intl;
      obj6.heading = intl2.string(util.t.Zenogr);
      const obj7 = { user: stateFromStores, disabled: editingDisabled };
      obj6.children = metroImportDefault(UserProfileEditableTileBannerImageButtonDefault, obj7);
      items2[1] = metroImportDefault(EditableTileGroup.EditableTileGroup, obj6);
      obj2.children = items2;
      tmp6 = React5(View, obj2);
    }
  }
  return tmp6;
}
