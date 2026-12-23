// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import PremiumUtilsDefault from "../../../../../utils/PremiumUtils.tsx";
import EditableTileGroup2 from "../../../../user_profile/native/EditableTileGroup.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

const UserProfileEditableTileNameplateButtonDefault = tmp5(17042);
const UserProfileEditableTileAvatarButtonDefault = tmp5(17049);
const UserProfileEditableTileAvatarDecorationButtonDefault = tmp5(17052);
const UserProfileEditableTileDisplayNameStyleButtonDefault = tmp5(17053);
const UserProfileEditableTileBannerImageButtonDefault = tmp5(17055);
const UserProfileEditableTileBannerColorButtonDefault = tmp5(17058);
const UserProfileEditableTileProfileEffectButtonDefault = tmp5(17059);
require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  container: {
    paddingHorizontal: fn(7884).PROFILE_SIDE_PADDING,
    paddingTop: nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_24,
  },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx",
);

export default function UserProfileEditorV2StylesSection(arg0) {
  ({ guildId, editingDisabled } = arg0);
  let tmp9Result2 = dependencyMap;
  const tmp = closure_7();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp5 = importDefault;
  const result = PremiumUtilsDefault.canUsePremiumProfileCustomization(stateFromStores);
  if (null == stateFromStores) {
    return null;
  } else {
    const obj3 = { style: tmp.container, children: null };
    const obj4 = { heading: null, children: null };
    const intl = util.intl;
    obj4.heading = intl.string(util.t.x5CoXR);
    const obj5 = { user: stateFromStores, guildId, disabled: editingDisabled };
    obj4.children = hasOwnProperty(UserProfileEditableTileNameplateButtonDefault, obj5);
    const items1 = [hasOwnProperty(EditableTileGroup2.EditableTileGroup, obj4), , , ,];
    const obj6 = { heading: null, children: null };
    const intl2 = util.intl;
    obj6.heading = intl2.string(util.t["50Nwpc"]);
    const obj7 = { user: stateFromStores, guildId, disabled: editingDisabled };
    const items2 = [hasOwnProperty(UserProfileEditableTileAvatarButtonDefault, obj7)];
    const obj8 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2[1] = hasOwnProperty(UserProfileEditableTileAvatarDecorationButtonDefault, obj8);
    obj6.children = items2;
    items1[1] = timestampProducer(EditableTileGroup2.EditableTileGroup, obj6);
    let tmp9Result = result;
    if (result) {
      const obj9 = { heading: null, showNitroIcon: true, children: null };
      const intl3 = util.intl;
      obj9.heading = intl3.string(util.t.NEzEws);
      const obj10 = { user: stateFromStores, guildId, disabled: editingDisabled };
      obj9.children = hasOwnProperty(UserProfileEditableTileDisplayNameStyleButtonDefault, obj10);
      tmp9Result = hasOwnProperty(EditableTileGroup2.EditableTileGroup, obj9);
    }
    items1[2] = tmp9Result;
    let EditableTileGroup = EditableTileGroup2.EditableTileGroup;
    if (result) {
      const obj11 = { heading: null, showNitroIcon: true, children: null };
      const intl5 = util.intl;
      obj11.heading = intl5.string(util.t.Zenogr);
      const obj12 = { user: stateFromStores, guildId, disabled: editingDisabled };
      obj11.children = hasOwnProperty(UserProfileEditableTileBannerImageButtonDefault, obj12);
      let obj13 = obj11;
    } else {
      obj13 = { heading: null, children: null };
      const intl4 = util.intl;
      obj13.heading = intl4.string(util.t["/X3fkf"]);
      const obj14 = { user: stateFromStores, disabled: editingDisabled };
      obj13.children = hasOwnProperty(UserProfileEditableTileBannerColorButtonDefault, obj14);
    }
    items1[3] = hasOwnProperty(EditableTileGroup, obj13);
    EditableTileGroup = EditableTileGroup2.EditableTileGroup;
    const obj15 = { heading: null, children: null };
    const intl6 = util.intl;
    obj15.heading = intl6.string(util.t["Vfbar/"]);
    tmp5 = UserProfileEditableTileProfileEffectButtonDefault;
    const obj16 = { user: stateFromStores, guildId, disabled: editingDisabled };
    tmp9Result2 = hasOwnProperty(tmp5, obj16);
    obj15.children = tmp9Result2;
    items1[4] = hasOwnProperty(EditableTileGroup, obj15);
    obj3.children = items1;
    timestampProducer(View, obj3);
  }
}
