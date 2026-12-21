// discord_app/modules/game_organizations/native/LinkGameOrganizationSuccessModal.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2708 from "../GameOrganizations.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import GuildIcon from "../../guild/native/GuildIcon.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import GameIcon from "../../game_detection/native/GameIcon.tsx";
import ModalScreen from "../../../design/components/Modal/native/ModalScreen.native.tsx";
import ModalContent from "../../../design/components/Modal/native/ModalContent.native.tsx";
import ModalFooter from "../../../design/components/Modal/native/ModalFooter.native.tsx";
import GameOrganizationLinkGraphicDefault from "GameOrganizationLinkGraphic.tsx";
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationModal/LinkGameOrganizationStepHeader.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
const GameIconDefault = GameIcon;

require = fn;
function closeLinkGameOrganizationSuccessModal() {
  ModalActionCreatorsDefault.popWithKey(closure_4);
}
function LinkGameOrganizationSuccessScreen(arg0) {
  ({ game, guildId: require } = arg0);
  ({ gameOrganizationName, displayNoun } = arg0);
  items = [GuildStore];
  const stateFromStores = initialize.useStateFromStores(items, () => GuildStore.getGuild(_require));
  const obj2 = { spacing: nativeDefault.space.PX_24, children: null };
  let tmp5Result = null != stateFromStores;
  if (tmp5Result) {
    const obj3 = { start: null, end: null };
    const obj4 = { game, size: null };
    const tmp6Result = GameOrganizationLinkGraphicDefault;
    obj4.size = GameIcon.GameIconSizes.LARGE;
    obj3.start = closure_5(GameIconDefault, obj4);
    const obj5 = { guild: stateFromStores, size: null };
    const tmp6Result4 = GameIconDefault;
    obj5.size = GuildIcon.GuildIconSizes.XXLARGE;
    obj3.end = closure_5(GuildIconDefault, obj5);
    tmp5Result = closure_5(tmp6Result, obj3);
    const tmp6Result5 = GuildIconDefault;
  }
  const obj6 = { children: null };
  const obj7 = { children: null };
  const items1 = [tmp5Result];
  const obj8 = { title: null, subtitle: null };
  const intl = util.intl;
  obj8.title = intl.formatToPlainString(_modDef2708.LicF4i, { gameOrganizationName });
  const intl2 = util.intl;
  obj8.subtitle = intl2.formatToPlainString(_modDef2708.kD0uzP, { displayNoun, gameName: game.name });
  items1[1] = closure_5(LinkGameOrganizationStepHeaderDefault, obj8);
  obj2.children = items1;
  obj7.children = closure_6(Stack_Stack.Stack, obj2);
  const items2 = [closure_5(ModalContent.ModalContent, obj7)];
  const obj10 = { children: null };
  const obj11 = { text: null, size: "lg", onPress: null };
  const intl3 = util.intl;
  obj11.text = intl3.string(_modDef2708.jlrwIu);
  obj11.onPress = closeLinkGameOrganizationSuccessModal;
  obj10.children = closure_5(components_Button_Button.Button, obj11);
  items2[1] = closure_5(ModalFooter.ModalFooter, obj10);
  obj6.children = items2;
  return closure_6(ModalScreen.ModalScreen, obj6);
}
let closure_4 = fn(20991).LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const constants = { SUCCESS: "SUCCESS" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationSuccessModal.tsx");

export default function LinkGameOrganizationSuccessModal(arg0) {
  _require = arg0;
  items = [arg0];
  const navigatorScreens = require("Navigator").useNavigatorScreens(() => {
    const obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(closeLinkGameOrganizationSuccessModal),
      headerTitle() {
        return null;
      },
      render() {
        const merged = Object.assign(closure_1_0);
        return closure_2_5(LinkGameOrganizationSuccessScreen, {});
      },
    };
    obj[constants.SUCCESS] = obj2;
    return obj;
  }, items);
  return closure_5(require("Modal").Modal, {
    screens: navigatorScreens,
    initialRouteName: constants.SUCCESS,
    gradientColor: "purple",
  });
}
