// discord_app/modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import getGameMediaRefURL from "../../games/getGameMediaRefURL.tsx";
import _modDef2706 from "../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import BottomSheetTitleHeader from "../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import GameIcon from "../../game_detection/native/GameIcon.tsx";
import ExperimentalGameControllerLinkIcon from "../../../design/components/Icon/native/redesign/generated/ExperimentalGameControllerLinkIcon.tsx";
import PromoSheet from "../../../design/components/Sheet/native/PromoSheet.native.tsx";
import GameOrganizationLinkGraphicDefault from "GameOrganizationLinkGraphic.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx",
);

export default function GameOrganizationLinkAccountActionSheet(arg0) {
  ({ application, game, displayNoun } = arg0);
  ({ gameName, onLinkAccount } = arg0);
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    illustration: null,
    title: null,
    description: null,
    actions: null,
  };
  let tmp7 = application;
  if (null != game) {
    tmp7 = application;
    if (tmpResult.hasGameMediaRef(game.icon)) {
      tmp7 = game;
    }
    tmpResult = getGameMediaRefURL;
  }
  const obj3 = { start: null, end: null };
  obj3.start = <tmp6 game={tmp7} size={GameIcon.GameIconSizes.LARGE} />;
  let avatarSource;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  const obj4 = { game: tmp7, size: GameIcon.GameIconSizes.LARGE };
  obj3.end = jsx(native.Avatar, { source: avatarSource, size: native.AvatarSizes.XXLARGE });
  obj2.illustration = <tmp5 start={null} end={null} />;
  const intl = util.intl;
  obj2.title = intl.formatToPlainString(_modDef2706.a1DdcF, { gameName, displayNoun });
  const intl2 = util.intl;
  obj2.description = intl2.formatToPlainString(_modDef2706["xd+PSv"], { displayNoun });
  const obj6 = { text: null, icon: null, iconPosition: "start", size: "lg", onPress: null };
  const intl3 = util.intl;
  obj6.text = intl3.string(_modDef2706.qD9GKX);
  const obj5 = { source: avatarSource, size: native.AvatarSizes.XXLARGE };
  obj6.icon = jsx(ExperimentalGameControllerLinkIcon.ExperimentalGameControllerLinkIcon, {
    size: "sm",
    color: nativeDefault.colors.WHITE,
  });
  obj6.onPress = onLinkAccount;
  obj2.actions = jsx(components_Button_Button.Button, {
    text: null,
    icon: null,
    iconPosition: "start",
    size: "lg",
    onPress: null,
  });
  return jsx(PromoSheet.PromoSheet, {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    illustration: null,
    title: null,
    description: null,
    actions: null,
  });
}
