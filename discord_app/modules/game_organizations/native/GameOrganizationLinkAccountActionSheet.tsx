// discord_app/modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx
import _mod17 from "../../../../_runtime/metro/00017__.js";
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import getGameMediaRefURL from "../../games/getGameMediaRefURL.tsx";
import _modDef2685 from "../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import BottomSheetTitleHeader from "../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import GameIcon from "../../game_detection/native/GameIcon.tsx";
import ExperimentalGameControllerLinkIcon from "../../../design/components/Icon/native/redesign/generated/ExperimentalGameControllerLinkIcon.tsx";
import PromoSheet from "../../../design/components/Sheet/native/PromoSheet.native.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import createStyles from "../../../design/components/Styles/native/createStyles.tsx";
import size_mod from "../../../../_runtime/metro/00002__.js";

const GameIconDefault = GameIcon;

const View = _mod17.View;
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let obj = { linkDots: { flexDirection: "row", gap: nativeDefault.space.PX_8 }, linkDot: null };
let size = {
  width: 7,
  height: 7,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
};
obj.linkDot = size;
let closure_7 = createStyles.createStyles(obj);
let size = size_mod;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx",
);

export default function GameOrganizationLinkAccountActionSheet(arg0) {
  ({ application, game, displayNoun } = arg0);
  ({ gameName, onLinkAccount } = arg0);
  const tmp = closure_7();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = {
    header: hasOwnProperty(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    illustration: null,
    title: null,
    description: null,
    actions: null,
  };
  const obj3 = {
    direction: "horizontal",
    justify: "center",
    align: "center",
    spacing: nativeDefault.space.PX_10,
    children: null,
  };
  let tmp8 = application;
  if (null != game) {
    tmp8 = application;
    if (tmp2Result.hasGameMediaRef(game.icon)) {
      tmp8 = game;
    }
    tmp2Result = getGameMediaRefURL;
  }
  const tmp7 = GameIconDefault;
  const items1 = [hasOwnProperty(tmp7, { game: tmp8, size: GameIcon.GameIconSizes.LARGE }), ,];
  const obj5 = { style: tmp.linkDots, children: null };
  const items2 = [
    hasOwnProperty(View, { style: tmp.linkDot }),
    hasOwnProperty(View, { style: tmp.linkDot }),
    hasOwnProperty(View, { style: tmp.linkDot }),
  ];
  obj5.children = items2;
  items1[1] = timestampProducer(View, obj5);
  let avatarSource;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  const obj4 = { game: tmp8, size: GameIcon.GameIconSizes.LARGE };
  const obj6 = { style: tmp.linkDot };
  const obj7 = { style: tmp.linkDot };
  const obj8 = { style: tmp.linkDot };
  items1[2] = hasOwnProperty(native.Avatar, { source: avatarSource, size: native.AvatarSizes.XXLARGE });
  obj3.children = items1;
  obj2.illustration = timestampProducer(Stack_Stack.Stack, obj3);
  const intl = util.intl;
  obj2.title = intl.formatToPlainString(_modDef2685.a1DdcF, { gameName, displayNoun });
  const intl2 = util.intl;
  obj2.description = intl2.formatToPlainString(_modDef2685["xd+PSv"], { displayNoun });
  const obj10 = { text: null, icon: null, iconPosition: "start", size: "lg", onPress: null };
  const intl3 = util.intl;
  obj10.text = intl3.string(_modDef2685.qD9GKX);
  const obj9 = { source: avatarSource, size: native.AvatarSizes.XXLARGE };
  obj10.icon = hasOwnProperty(ExperimentalGameControllerLinkIcon.ExperimentalGameControllerLinkIcon, {
    size: "sm",
    color: nativeDefault.colors.WHITE,
  });
  obj10.onPress = onLinkAccount;
  obj2.actions = hasOwnProperty(components_Button_Button.Button, obj10);
  return hasOwnProperty(PromoSheet.PromoSheet, obj2);
}
