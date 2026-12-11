// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import EditableTileGroup from "../../../../user_profile/native/EditableTileGroup.tsx";
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton.tsx";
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
const createStyles = fn(5238);
let obj2 = {
  container: {
    paddingHorizontal: fn(7713).PROFILE_SIDE_PADDING,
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
      obj3.heading = intl.string(util.t.x5CoXR);
      const obj4 = { user: stateFromStores, disabled: editingDisabled };
      obj3.children = metroImportDefault(UserProfileEditableTileNameplateButtonDefault, obj4);
      const items1 = [metroImportDefault(EditableTileGroup.EditableTileGroup, obj3), ,];
      const obj5 = { heading: null, children: null };
      const intl2 = util.intl;
      obj5.heading = intl2.string(util.t["50Nwpc"]);
      const obj6 = { user: stateFromStores, disabled: editingDisabled };
      const items2 = [metroImportDefault(UserProfileEditableTileAvatarButtonDefault, obj6)];
      const obj7 = { user: stateFromStores, disabled: editingDisabled };
      items2[1] = metroImportDefault(UserProfileEditableTileAvatarDecorationButtonDefault, obj7);
      obj5.children = items2;
      items1[1] = React5(EditableTileGroup.EditableTileGroup, obj5);
      const obj8 = { heading: null, showNitroIcon: true, children: null };
      const intl3 = util.intl;
      obj8.heading = intl3.string(util.t.Zenogr);
      const obj9 = { user: stateFromStores, disabled: editingDisabled };
      obj8.children = metroImportDefault(UserProfileEditableTileBannerImageButtonDefault, obj9);
      items1[2] = metroImportDefault(EditableTileGroup.EditableTileGroup, obj8);
      obj2.children = items1;
      tmp6 = React5(View, obj2);
    }
  }
  return tmp6;
}
