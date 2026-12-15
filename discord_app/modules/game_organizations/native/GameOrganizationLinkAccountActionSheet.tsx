// === Module 12469: GameOrganizationLinkAccountActionSheet ===

// Module 12469 (GameOrganizationLinkAccountActionSheet)
import _mod17 from "module_17" /* 17 */;
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import native from "native" /* 1188 */;
import getGameMediaRefURL from "getGameMediaRefURL" /* 2158 */;
import _modDef2685 from "module_2685" /* 2685 */;
import Stack_Stack from "Stack/Stack" /* 5825 */;
import components_Button_Button from "components/Button/Button" /* 5840 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7716 */;
import GameIcon from "GameIcon" /* 7741 */;
import ExperimentalGameControllerLinkIcon from "ExperimentalGameControllerLinkIcon" /* 9585 */;
import PromoSheet from "PromoSheet" /* 10879 */;
import UserStore from "UserStore" /* 1389 */;
import jsxProd from "jsxProd" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size_mod from "module_2" /* 2 */;

const GameIconDefault = GameIcon;

const View = _mod17.View;
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let obj = { linkDots: { flexDirection: "row", gap: nativeDefault.space.PX_8 }, linkDot: null };
let size = { width: 7, height: 7, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_MUTED };
obj.linkDot = size;
let closure_7 = createStyles.createStyles(obj);
let size = size_mod;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx");

export default function GameOrganizationLinkAccountActionSheet(arg0) {
  ({ application, game, displayNoun } = arg0);
  ({ gameName, onLinkAccount } = arg0);
  const tmp = closure_7();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = { header: hasOwnProperty(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), illustration: null, title: null, description: null, actions: null };
  const obj3 = { direction: "horizontal", justify: "center", align: "center", spacing: nativeDefault.space.PX_10, children: null };
  let tmp8 = application;
  if (null != game) {
    tmp8 = application;
    if (tmp2Result.hasGameMediaRef(game.icon)) {
      tmp8 = game;
    }
    tmp2Result = getGameMediaRefURL;
  }
  const tmp7 = GameIconDefault;
  const items1 = [hasOwnProperty(tmp7, { game: tmp8, size: GameIcon.GameIconSizes.LARGE }), , ];
  const obj5 = { style: tmp.linkDots, children: null };
  const items2 = [hasOwnProperty(View, { style: tmp.linkDot }), hasOwnProperty(View, { style: tmp.linkDot }), hasOwnProperty(View, { style: tmp.linkDot })];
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
  obj10.icon = hasOwnProperty(ExperimentalGameControllerLinkIcon.ExperimentalGameControllerLinkIcon, { size: "sm", color: nativeDefault.colors.WHITE });
  obj10.onPress = onLinkAccount;
  obj2.actions = hasOwnProperty(components_Button_Button.Button, obj10);
  return hasOwnProperty(PromoSheet.PromoSheet, obj2);
};