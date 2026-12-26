// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx
import NavigatorHeader from "../../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import NoLinkableGameOrganizationsScreenDefault from "NoLinkableGameOrganizationsScreen.tsx";
import getInitialChannelLinkChoicesDefault from "../../getInitialChannelLinkChoices.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function NoLinkableGameOrganizationsModal(game) {
  game = game.game;
  items = [game];
  const navigatorScreens = game(7534).useNavigatorScreens(() => {
    const obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(metroImportDefault),
      headerTitle() {
        return null;
      },
      render() {
        return jsx(NoLinkableGameOrganizationsScreenDefault, { game });
      },
    };
    obj[constants.NO_ORGANIZATIONS] = obj2;
    return obj;
  }, items);
  return jsx(game(12629).Modal, { screens: navigatorScreens, initialRouteName: constants.NO_ORGANIZATIONS });
}
function LinkGameOrganizationStepModal(game) {
  game = game.game;
  const guildId = game.guildId;
  const gameOrganizations = game.gameOrganizations;
  first = undefined;
  LinkGameOrganizationStep = undefined;
  first1 = undefined;
  closure_7 = undefined;
  let callback;
  let callback1;
  const tmp3 = guildId(gameOrganizations[9])(guildId);
  _slicedToArray = tmp3;
  [first, LinkGameOrganizationStep] = first.useState(null);
  [first1, closure_7] = first.useState({});
  let id;
  if (first != null) {
    id = first.id;
  }
  items = [id, tmp3];
  callback = first.useCallback((id) => {
    id = undefined;
    if (first != null) {
      id = first.id;
    }
    if (id.id !== id) {
      closure_7(getInitialChannelLinkChoicesDefault(id.channels, closure_3));
    }
    closure_5(id);
  }, items);
  callback1 = first.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_7((arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  const items1 = [game, guildId, gameOrganizations, first, tmp3, first1, callback, callback1];
  const navigatorScreens = game(gameOrganizations[5]).useNavigatorScreens(() => {
    let obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(metroImportDefault),
      render() {
        return callback(game(gameOrganizations[11]).SelectOrganizationStep, {
          game,
          gameOrganizations,
          selectedGameOrganization,
          onSelectGameOrganization,
        });
      },
    };
    obj[LinkGameOrganizationStep.SELECT_ORGANIZATION] = obj2;
    const obj4 = { headerLeft: null, render: null };
    obj4.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj4.render = function render() {
      let tmp2 = null;
      if (null != selectedGameOrganization) {
        const obj = {
          game,
          guildId,
          gameOrganization: tmp,
          linkableChannels,
          channelLinkChoices,
          onChannelLinkChoiceChange,
        };
        tmp2 = callback(game(gameOrganizations[12]).SelectChannelsStep, obj);
      }
      return tmp2;
    };
    obj[LinkGameOrganizationStep.SELECT_CHANNELS] = obj4;
    const obj6 = { headerLeft: null, render: null };
    obj6.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj6.render = function render() {
      let tmp2 = null;
      if (null != selectedGameOrganization) {
        const obj = { game, guildId, gameOrganization: tmp, channelLinkChoices };
        tmp2 = callback(game(gameOrganizations[13]).ReviewStep, obj);
      }
      return tmp2;
    };
    obj[LinkGameOrganizationStep.REVIEW] = obj6;
    return obj;
  }, items1);
  let obj3 = {
    screens: navigatorScreens,
    initialRouteName: LinkGameOrganizationStep.SELECT_ORGANIZATION,
    steps: guildId(gameOrganizations[15])(first),
    headerBackTitle: null,
  };
  const intl = game(tmp2[16]).intl;
  obj3.headerBackTitle = intl.string(game(gameOrganizations[16]).t["13/7kX"]);
  return callback(game(gameOrganizations[14]).StepModal, obj3);
}
const LinkGameOrganizationStep = fn(21131).LinkGameOrganizationStep;
const LinkGameOrganizationModalConstants = fn(21134);
({ LinkGameOrganizationScenes: closure_6, closeLinkGameOrganizationModal: metroImportDefault } =
  LinkGameOrganizationModalConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx",
);

export default function LinkGameOrganizationModal(arg0) {
  ({ game, gameOrganizations } = arg0);
  if (0 === gameOrganizations.length) {
    const obj2 = { game };
    let tmp4 = <NoLinkableGameOrganizationsModal game={game} />;
  } else {
    const obj = { game, guildId: tmp, gameOrganizations };
    tmp4 = <LinkGameOrganizationStepModal game={game} guildId={tmp} gameOrganizations={gameOrganizations} />;
  }
  return tmp4;
}
