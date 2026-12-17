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
  const navigatorScreens = game(7454).useNavigatorScreens(() => {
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
  return jsx(game(12305).Modal, { screens: navigatorScreens, initialRouteName: constants.NO_ORGANIZATIONS });
}
function LinkGameOrganizationStepModal(game) {
  game = game.game;
  const guildId = game.guildId;
  const gameOrganizations = game.gameOrganizations;
  const error = game.error;
  let callback;
  let callback1;
  const tmp3 = guildId(gameOrganizations[9])(guildId);
  noop = tmp3;
  const tmp4 = error(noop.useState(null), 2);
  const first = tmp4[0];
  closure_6 = tmp4[1];
  const tmp6 = error(noop.useState({}), 2);
  const first1 = tmp6[0];
  jsx = tmp6[1];
  let id;
  if (first != null) {
    id = first.id;
  }
  items = [id, tmp3];
  callback = noop.useCallback((id) => {
    id = undefined;
    if (first != null) {
      id = first.id;
    }
    if (id.id !== id) {
      closure_8(getInitialChannelLinkChoicesDefault(id.channels, closure_4));
    }
    closure_6(id);
  }, items);
  callback1 = noop.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_8((arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  const items1 = [game, guildId, gameOrganizations, error, first, tmp3, first1, callback, callback1];
  const navigatorScreens = game(gameOrganizations[5]).useNavigatorScreens(() => {
    let obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(metroImportDefault),
      render() {
        return closure_8(game(gameOrganizations[11]).SelectOrganizationStep, {
          game,
          gameOrganizations,
          error,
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
        tmp2 = closure_8(game(gameOrganizations[12]).SelectChannelsStep, obj);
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
        tmp2 = closure_8(game(gameOrganizations[13]).ReviewStep, obj);
      }
      return tmp2;
    };
    obj[LinkGameOrganizationStep.REVIEW] = obj6;
    return obj;
  }, items1);
  let obj3 = {
    screens: navigatorScreens,
    initialRouteName: first.SELECT_ORGANIZATION,
    steps: guildId(gameOrganizations[15])(first),
    headerBackTitle: null,
  };
  const intl = game(tmp2[16]).intl;
  obj3.headerBackTitle = intl.string(game(gameOrganizations[16]).t["13/7kX"]);
  return jsx(game(gameOrganizations[14]).StepModal, {
    screens: navigatorScreens,
    initialRouteName: first.SELECT_ORGANIZATION,
    steps: guildId(gameOrganizations[15])(first),
    headerBackTitle: null,
  });
}
const LinkGameOrganizationStep = fn(20978).LinkGameOrganizationStep;
const LinkGameOrganizationModalConstants = fn(20981);
({ LinkGameOrganizationScenes: closure_6, closeLinkGameOrganizationModal: metroImportDefault } =
  LinkGameOrganizationModalConstants);
let jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx",
);

export default function LinkGameOrganizationModal(guildId) {
  ({ game, gameOrganizations, error } = guildId);
  if (null == error) {
    if (0 === gameOrganizations.length) {
      const obj = { game };
      let tmp = <NoLinkableGameOrganizationsModal game={game} />;
    }
    return tmp;
  }
  tmp = (
    <LinkGameOrganizationStepModal
      game={game}
      guildId={guildId.guildId}
      gameOrganizations={gameOrganizations}
      error={error}
    />
  );
}
