// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
let closure_5 = fn(20952).LinkGameOrganizationScenes;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx",
);

export function SelectOrganizationStep(gameOrganizations) {
  ({ game, error } = gameOrganizations);
  _require = undefined;
  let first;
  _require = require("useNavigation").useNavigation();
  let obj = require("useNavigation");
  const displayNoun = first(12489)(game.getOfficialApplicationId()).displayNoun;
  const tmp5 = _slicedToArray(noop.useState(null), 2);
  first = tmp5[0];
  const obj2 = { spacing: first(575).space.PX_32, children: null };
  const obj3 = { title: null, subtitle: null };
  const tmp4 = first(12489);
  const intl = require("util").intl;
  obj3.title = intl.formatToPlainString(first(2695).GdDUCS, { displayNoun });
  let formatToPlainStringResult;
  if (null == error) {
    const intl2 = tmp(1114).intl;
    const obj4 = { displayNoun, gameName: game.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp3(2695).mI9ID5, obj4);
  }
  obj3.subtitle = formatToPlainStringResult;
  items = [closure_6(first(20954), obj3)];
  if (null != error) {
    if (error instanceof tmp(5984).APIError) {
      let anyErrorMessage = error.getAnyErrorMessage();
    } else {
      const intl3 = tmp(1114).intl;
      anyErrorMessage = intl3.string(tmp(1114).t["rTU7/z"]);
    }
    const obj5 = { type: "critical", role: "alert", message: anyErrorMessage };
    closure_6(tmp(8175).InlineNotice, obj5);
  } else {
    const obj6 = {
      gameOrganizations: gameOrganizations.gameOrganizations,
      selectedGameOrganizationId: null,
      onSelect: null,
      displayNoun: null,
    };
    let id;
    if (first != null) {
      id = first.id;
    }
    if (id == null) {
      id = null;
    }
    obj6.selectedGameOrganizationId = id;
    obj6.onSelect = tmp5[1];
    obj6.displayNoun = displayNoun;
    const obj7 = { children: null };
    const obj8 = { children: null };
    items[1] = closure_6(tmp3(20956), obj6);
    obj2.children = items;
    obj8.children = closure_7(require("Stack/Stack").Stack, obj2);
    const items1 = [closure_6(require("ModalContent").ModalContent, obj8)];
    const obj9 = { children: null };
    const obj10 = { text: null, size: "lg", disabled: null, onPress: null };
    const intl4 = tmp(1114).intl;
    obj10.text = intl4.string(tmp(1114).t["3PatSz"]);
    obj10.disabled = null == first;
    obj10.onPress = function onPress() {
      if (null != first) {
        const obj = { gameOrganization: tmp };
        navigation.navigate(constants.SELECT_CHANNELS, obj);
      }
    };
    obj9.children = closure_6(tmp(5845).Button, obj10);
    items1[1] = closure_6(tmp(12497).ModalFooter, obj9);
    obj7.children = items1;
    return closure_7(require("ModalScreen").ModalScreen, obj7);
  }
  const tmp9 = first(20954);
}
