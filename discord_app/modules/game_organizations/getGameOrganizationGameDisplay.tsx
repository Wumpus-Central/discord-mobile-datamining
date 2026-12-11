// === Module 12191: getGameOrganizationGameDisplay ===

// Module 12191 (getGameOrganizationGameDisplay)
import getGameMediaRefURLDefault from "getGameMediaRefURL" /* 2158 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationGameDisplay.tsx");

export function getGameOrganizationGameName(application, tmp2ResultResult) {
  let name;
  if (tmp2ResultResult != null) {
    name = tmp2ResultResult.name;
  }
  if (name == null) {
    name = application.name;
  }
  return name;
}
export function getGameOrganizationGameIconURL(application, game, PX_16) {
  let iconUrl = null;
  if (null != game) {
    const obj = { size: PX_16 };
    iconUrl = getGameMediaRefURLDefault(game.id, game.icon, obj);
  }
  if (iconUrl == null) {
    iconUrl = application.iconUrl;
  }
  return iconUrl;
}