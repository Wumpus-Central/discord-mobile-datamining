// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
let closure_6 = fn(20981).closeLinkGameOrganizationModal;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx",
);

export function ReviewStep(game) {
  game = game.game;
  ({ guildId: importDefault, gameOrganization } = game);
  const channelLinkChoices = game.channelLinkChoices;
  closure_9 = async function _handleConfirm() {
    React5(true);
    await closure_0(tmp28[10]).linkGameOrganization({
      guildId,
      gameOrganizationId: id.id,
      applicationId,
      channelLinkChoices,
    });
    if (1 === tmp7) {
      c3 = 0;
      closure_128_0 = tmp28;
      closure_129_8(false);
      tmp3(tmp28[12])({ error: closure_128_0 });
      c5 = 3;
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 !== 2) {
      applicationId();
      tmp3(tmp28[11])({
        game: closure_129_0,
        guildId: closure_129_1,
        gameOrganizationName: closure_129_2.name,
        displayNoun: closure_129_5,
      });
      c3 = 0;
    }
    return value;
  };
  const navigation = game(gameOrganization[5]).useNavigation();
  let obj = game(gameOrganization[5]);
  const displayNoun = require("useGameOrganizationApplicationConfig")(game.getOfficialApplicationId()).displayNoun;
  const applicationId = gameOrganization.applicationId;
  ({ roles, channels } = gameOrganization);
  const tmp5 = require("useGameOrganizationApplicationConfig");
  const getOrFetchApplication = game(gameOrganization[7]).useGetOrFetchApplication(applicationId);
  const arr = require("useChannelLinkChoiceLinks")(channels, channelLinkChoices);
  const tmp7 = navigation(displayNoun.useState(false), 2);
  const disabled = tmp7[0];
  closure_8 = tmp7[1];
  items = [navigation, disabled];
  const layoutEffect = displayNoun.useLayoutEffect(() => {
    const headerBackButton = game(gameOrganization[9]).getHeaderBackButton(undefined, first);
    navigation.setOptions({
      headerLeft(arg0) {
        const obj = {};
        const merged = Object.assign(arg0);
        obj.disabled = disabled;
        return closure_0(obj);
      },
      gestureEnabled: !first,
    });
  }, items);
  let tmp13Result = roles.length > 0;
  let tmp13Result2 = arr.length > 0;
  const obj3 = { spacing: require("native").space.PX_32, children: null };
  const obj4 = { title: null };
  const obj2 = game(gameOrganization[7]);
  const intl = game(gameOrganization[18]).intl;
  obj4.title = intl.string(require("../../../GameOrganizations.messages.js")["5Y95WX"]);
  const items1 = [disabled(require("LinkGameOrganizationStepHeader"), obj4)];
  const obj5 = { spacing: require("native").space.PX_24, children: null };
  const obj6 = { gameOrganization, application: getOrFetchApplication, game: null };
  const obj7 = { id: game.id, name: game.name, icon: null };
  const media = game.media;
  let icon;
  const tmp14 = require("LinkGameOrganizationStepHeader");
  if (media != null) {
    icon = media.icon;
  }
  if (icon == null) {
    icon = null;
  }
  obj7.icon = icon;
  obj6.game = obj7;
  const items2 = [disabled(require("GameOrganizationCard"), obj6), ,];
  if (tmp13Result) {
    const obj8 = { title: null, description: null, children: null };
    const intl2 = tmp(gameOrganization[18]).intl;
    obj8.title = intl2.string(require("../../../GameOrganizations.messages.js").a5Zg5w);
    const intl3 = tmp(gameOrganization[18]).intl;
    const obj9 = { displayNoun, gameName: game.name };
    obj8.description = intl3.formatToPlainString(require("../../../GameOrganizations.messages.js").rIarAg, obj9);
    const obj10 = { children: null };
    const tmp4Result = require("GameOrganizationSection");
    obj10.children = roles.map((name) => {
      const id = name.id;
      return first(
        require("RolePill"),
        { role: { id, name: name.name, colorString: null }, disableInteraction: true },
        id,
      );
    });
    obj8.children = tmp13(require("GameOrganizationRolePills"), obj10);
    tmp13Result = tmp13(tmp4Result, obj8);
    const tmp4Result3 = require("GameOrganizationRolePills");
  }
  items2[1] = tmp13Result;
  if (tmp13Result2) {
    const obj11 = { title: null, description: null, children: null };
    const intl4 = tmp(gameOrganization[18]).intl;
    obj11.title = intl4.string(require("../../../GameOrganizations.messages.js").DoLpwh);
    const intl5 = tmp(gameOrganization[18]).intl;
    const obj12 = { displayNoun, gameName: game.name };
    obj11.description = intl5.formatToPlainString(require("../../../GameOrganizations.messages.js")["0asS+9"], obj12);
    const obj13 = { links: arr };
    obj11.children = tmp13(require("GameOrganizationChannelLinks"), obj13);
    tmp13Result2 = tmp13(require("GameOrganizationSection"), obj11);
    const tmp4Result4 = require("GameOrganizationSection");
  }
  const obj14 = { children: null };
  const obj15 = { children: null };
  items2[2] = tmp13Result2;
  obj5.children = items2;
  items1[1] = closure_8(game(gameOrganization[15]).Stack, obj5);
  obj3.children = items1;
  obj15.children = closure_8(game(gameOrganization[15]).Stack, obj3);
  const items3 = [disabled(game(gameOrganization[14]).ModalContent, obj15)];
  const obj16 = { children: null };
  const obj17 = { text: null, size: "lg", loading: null, disabled: null, onPress: null };
  const intl6 = tmp(gameOrganization[18]).intl;
  obj17.text = intl6.formatToPlainString(require("../../../GameOrganizations.messages.js").PzMRNg, { displayNoun });
  obj17.loading = disabled;
  obj17.disabled = disabled;
  obj17.onPress = function handleConfirm() {
    const self = this;
    const apply = closure_9.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  obj16.children = disabled(game(gameOrganization[26]).Button, obj17);
  items3[1] = disabled(game(gameOrganization[25]).ModalFooter, obj16);
  obj14.children = items3;
  return closure_8(game(gameOrganization[13]).ModalScreen, obj14);
}
