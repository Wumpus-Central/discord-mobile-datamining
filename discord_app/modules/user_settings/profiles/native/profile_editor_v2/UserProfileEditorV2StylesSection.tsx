// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import EditableTileGroup from "../../../../user_profile/native/EditableTileGroup.tsx";
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton.tsx";
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton.tsx";
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton.tsx";
import UserProfileEditableTileDisplayNameStyleButtonDefault from "UserProfileEditableTileDisplayNameStyleButton.tsx";
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton.tsx";
import UserProfileEditableTileProfileEffectButtonDefault from "UserProfileEditableTileProfileEffectButton.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5310);
let obj2 = {
  container: {
    paddingHorizontal: fn(7789).PROFILE_SIDE_PADDING,
    paddingTop: nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_24,
  },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx",
);

export default function UserProfileEditorV2StylesSection(arg0) {
  ({ guildId, editingDisabled } = arg0);
  const tmp = closure_7();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp5 = null;
  if (null != stateFromStores) {
    const obj2 = { style: tmp.container, children: null };
    const obj3 = { heading: null, children: null };
    const intl = util.intl;
    obj3.heading = intl.string(util.t.x5CoXR);
    const obj4 = { user: stateFromStores, guildId, disabled: editingDisabled };
    obj3.children = hasOwnProperty(UserProfileEditableTileNameplateButtonDefault, obj4);
    const items1 = [hasOwnProperty(EditableTileGroup.EditableTileGroup, obj3), , , ,];
    const obj5 = { heading: null, children: null };
    const intl2 = util.intl;
    obj5.heading = intl2.string(util.t["50Nwpc"]);
    const obj6 = { user: stateFromStores, guildId, disabled: editingDisabled };
    const items2 = [hasOwnProperty(UserProfileEditableTileAvatarButtonDefault, obj6)];
    const obj7 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2[1] = hasOwnProperty(UserProfileEditableTileAvatarDecorationButtonDefault, obj7);
    obj5.children = items2;
    items1[1] = timestampProducer(EditableTileGroup.EditableTileGroup, obj5);
    const obj8 = { heading: null, showNitroIcon: true, children: null };
    const intl3 = util.intl;
    obj8.heading = intl3.string(util.t.NEzEws);
    const obj9 = { user: stateFromStores, guildId, disabled: editingDisabled };
    obj8.children = hasOwnProperty(UserProfileEditableTileDisplayNameStyleButtonDefault, obj9);
    items1[2] = hasOwnProperty(EditableTileGroup.EditableTileGroup, obj8);
    const obj10 = { heading: null, showNitroIcon: true, children: null };
    const intl4 = util.intl;
    obj10.heading = intl4.string(util.t.Zenogr);
    const obj11 = { user: stateFromStores, guildId, disabled: editingDisabled };
    obj10.children = hasOwnProperty(UserProfileEditableTileBannerImageButtonDefault, obj11);
    items1[3] = hasOwnProperty(EditableTileGroup.EditableTileGroup, obj10);
    const obj12 = { heading: null, children: null };
    const intl5 = util.intl;
    obj12.heading = intl5.string(util.t["Vfbar/"]);
    const obj13 = { user: stateFromStores, guildId, disabled: editingDisabled };
    obj12.children = hasOwnProperty(UserProfileEditableTileProfileEffectButtonDefault, obj13);
    items1[4] = hasOwnProperty(EditableTileGroup.EditableTileGroup, obj12);
    obj2.children = items1;
    tmp5 = timestampProducer(View, obj2);
  }
  return tmp5;
}
