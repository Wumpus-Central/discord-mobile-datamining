// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx
import NavigatorHeader from "../../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import NoLinkableGameOrganizationsScreenDefault from "NoLinkableGameOrganizationsScreen.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function NoLinkableGameOrganizationsModal(game) {
  game = game.game;
  items = [game];
  const navigatorScreens = game(7439).useNavigatorScreens(() => {
    const obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(closure_4),
      headerTitle() {
        return null;
      },
      render() {
        return jsx(NoLinkableGameOrganizationsScreenDefault, { game });
      },
    };
    obj[LinkGameOrganizationScenes.NO_ORGANIZATIONS] = obj2;
    return obj;
  }, items);
  return jsx(game(12292).Modal, {
    screens: navigatorScreens,
    initialRouteName: LinkGameOrganizationScenes.NO_ORGANIZATIONS,
  });
}
function LinkGameOrganizationStepModal(game) {
  game = game.game;
  const gameOrganizations = game.gameOrganizations;
  const error = game.error;
  items = [game, gameOrganizations, error];
  const navigatorScreens = game(error[3]).useNavigatorScreens(() => {
    const obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(closure_4),
      render() {
        return jsx(game(error[7]).SelectOrganizationStep, { game, gameOrganizations, error });
      },
    };
    obj[LinkGameOrganizationScenes.SELECT_ORGANIZATION] = obj2;
    const obj4 = { headerLeft: null, render: null };
    obj4.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj4.render = function render() {
      return jsx(game(error[8]).SelectChannelsStep, { game });
    };
    obj[LinkGameOrganizationScenes.SELECT_CHANNELS] = obj4;
    const obj6 = { headerLeft: null, render: null };
    obj6.headerLeft = NavigatorHeader.getHeaderBackButton();
    obj6.render = function render() {
      return jsx(game(error[9]).ReviewStep, { game });
    };
    obj[LinkGameOrganizationScenes.REVIEW] = obj6;
    return obj;
  }, items);
  let obj2 = {
    screens: navigatorScreens,
    initialRouteName: LinkGameOrganizationScenes.SELECT_ORGANIZATION,
    steps: items,
    headerBackTitle: null,
  };
  const intl = game(error[11]).intl;
  obj2.headerBackTitle = intl.string(game(error[11]).t["13/7kX"]);
  return jsx(game(error[10]).StepModal, {
    screens: navigatorScreens,
    initialRouteName: LinkGameOrganizationScenes.SELECT_ORGANIZATION,
    steps: items,
    headerBackTitle: null,
  });
}
const LinkGameOrganizationModalConstants = fn(20947);
const LinkGameOrganizationScenes = LinkGameOrganizationModalConstants.LinkGameOrganizationScenes;
let closure_4 = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
const jsx = fn(21).jsx;
let items = [, ,];
({ SELECT_ORGANIZATION: arr[0], SELECT_CHANNELS: arr[1], REVIEW: arr[2] } = LinkGameOrganizationScenes);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx",
);

export default function LinkGameOrganizationModal(arg0) {
  ({ game, gameOrganizations, error } = arg0);
  if (null == error) {
    if (0 === gameOrganizations.length) {
      const obj = { game };
      let tmp = <NoLinkableGameOrganizationsModal game={game} />;
    }
    return tmp;
  }
  tmp = <LinkGameOrganizationStepModal game={game} gameOrganizations={gameOrganizations} error={error} />;
}
