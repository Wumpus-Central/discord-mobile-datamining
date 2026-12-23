// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/NoLinkableGameOrganizationsScreen.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef2771 from "../../GameOrganizations.messages.js";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import ModalScreen from "../../../../design/components/Modal/native/ModalScreen.native.tsx";
import ModalContent from "../../../../design/components/Modal/native/ModalContent.native.tsx";
import useGameOrganizationApplicationConfigDefault from "../../useGameOrganizationApplicationConfig.tsx";
import ModalFooter from "../../../../design/components/Modal/native/ModalFooter.native.tsx";
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const onPress = fn(21118).closeLinkGameOrganizationModal;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/NoLinkableGameOrganizationsScreen.tsx",
);

export default function NoLinkableGameOrganizationsScreen(game) {
  game = game.game;
  const displayNoun = useGameOrganizationApplicationConfigDefault(game.getOfficialApplicationId()).displayNoun;
  const obj = { children: null };
  const obj2 = { children: null };
  const obj3 = { title: null, subtitle: null };
  const intl = util.intl;
  obj3.title = intl.formatToPlainString(_modDef2771.Jua0d6, { displayNoun });
  const intl2 = util.intl;
  obj3.subtitle = intl2.formatToPlainString(_modDef2771["uJQ/fg"], { displayNoun, gameName: game.name });
  obj2.children = React4(LinkGameOrganizationStepHeaderDefault, obj3);
  items = [React4(ModalContent.ModalContent, obj2)];
  const obj5 = { children: null };
  const obj6 = { text: null, size: "lg", onPress: null };
  const intl3 = util.intl;
  obj6.text = intl3.string(util.t["NX+WJN"]);
  obj6.onPress = onPress;
  obj5.children = React4(components_Button_Button.Button, obj6);
  items[1] = React4(ModalFooter.ModalFooter, obj5);
  obj.children = items;
  return hasOwnProperty(ModalScreen.ModalScreen, obj);
}
