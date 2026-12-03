// === Module 12076: GameOrganizationCantJoinActionSheet ===

// Module 12076 (GameOrganizationCantJoinActionSheet)
import _modDef2706 from "module_2706" /* 2706 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import transitionToGuild from "transitionToGuild" /* 8896 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12077 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12078 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5022 */;

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(hasOwnProperty);
}
const GameOrganizationInviteConstants = fn(11329);
({ GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY: hasOwnProperty, GameOrganizationCantJoinReasons: closure_6, GameOrganizationInviteJoinImpressionSteps: metroImportDefault } = GameOrganizationInviteConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationCantJoinActionSheet.tsx");

export default function GameOrganizationCantJoinActionSheet(reason) {
  reason = reason.reason;
  const tmp3 = useResolvedGameOrganizationInviteDefault(reason.code);
  let guildId;
  if (tmp3 != null) {
    guildId = tmp3.guildId;
  }
  let obj = { invite: tmp3, step: null, type: null };
  if (reason === constants.NO_CHARACTERS) {
    let ERROR = constants2.NO_CHARACTERS_AVAILABLE;
  } else {
    ERROR = constants2.ERROR;
  }
  obj.step = ERROR;
  obj.type = guildId(1265).ImpressionTypes.HALFSHEET;
  useTrackGameOrganizationInviteJoinImpressionDefault(obj);
  const tmpResult = useTrackGameOrganizationInviteJoinImpressionDefault;
  items = [GuildStore];
  [][0] = guildId;
  const stateFromStores = guildId(504).useStateFromStores(items, () => {
    let tmp2 = null != guildId;
    if (tmp2) {
      tmp2 = null != GuildStore.getGuild(tmp);
    }
    return tmp2;
  });
  if (null == tmp3) {
    return null;
  } else {
    let str = tmp3.displayNoun;
    if (str == null) {
      str = "other";
    }
    if (reason === constants.NO_CHARACTERS) {
      let lXyJMS = _modDef2706.lXyJMS;
    } else {
      lXyJMS = _modDef2706["IIR/NZ"];
    }
    const obj3 = { header: jsx(tmp9(7551).BottomSheetTitleHeader, { title: null }), title: null, description: null, actions: null };
    const intl = tmp9(1112).intl;
    const obj4 = { displayNoun: str };
    obj3.title = intl.formatToPlainString(_modDef2706.DinVUQ, obj4);
    const intl2 = tmp9(1112).intl;
    const obj5 = { displayNoun: str, guildName: tmp3.linkedGuild.name };
    obj3.description = intl2.formatToPlainString(lXyJMS, obj5);
    if (stateFromStores) {
      const obj6 = { text: null, size: "lg", onPress: null };
      const intl4 = tmp9(1112).intl;
      obj6.text = intl4.string(_modDef2706.H1wMHV);
      obj6.onPress = tmp12;
      let obj7 = obj6;
    } else {
      obj7 = { text: null, variant: "secondary", size: "lg", onPress: null };
      const intl3 = tmp9(1112).intl;
      obj7.text = intl3.string(tmp9(1112).t.cpT0Cq);
      obj7.onPress = hideSheet;
    }
    obj3.actions = jsx(tmp9(5684).Button, obj7);
    return jsx(tmp9(10579).PromoSheet, { header: jsx(tmp9(7551).BottomSheetTitleHeader, { title: null }), title: null, description: null, actions: null });
  }
  let obj2 = guildId(504);
};