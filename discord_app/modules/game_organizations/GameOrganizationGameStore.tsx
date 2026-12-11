// discord_app/modules/game_organizations/GameOrganizationGameStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";

function storeGame(id, game) {
  let flag = undefined !== game;
  if (!flag) {
    if (flag) {
      const _Map = Map;
      map = new Map(map);
      const result = map.set(id, game);
      flag = true;
    }
    return flag;
  } else {
    value = map.get(id);
    if (null != value) {
      if (null != game) {
        let tmp4 = value.id === game.id && value.name === game.name;
        if (tmp4) {
          const icon = value.icon;
          let type;
          if (icon != null) {
            type = icon.type;
          }
          const icon2 = game.icon;
          let type1;
          if (icon2 != null) {
            type1 = icon2.type;
          }
          tmp4 = type === type1;
        }
        if (tmp4) {
          let value3;
          if (value.icon != null) {
            value3 = iter.value;
          }
          let value4;
          if (game.icon != null) {
            value4 = iter2.value;
          }
          tmp4 = value3 === value4;
        }
      }
    }
    tmp4 = value === game;
  }
}
function handleOrganizationUpdate(gameOrganization) {
  return storeGame(gameOrganization.gameOrganization.applicationId, gameOrganization.game);
}
let map = new Map();
const Store = initializeDefault.Store;
class GameOrganizationGameStore extends Store {}
const prototype = GameOrganizationGameStore.prototype;
prototype["getGames"] = function getGames() {
  return map;
};
prototype["getGame"] = function getGame(arg0) {
  value = undefined;
  if (null != arg0) {
    value = map.get(arg0);
  }
  if (value == null) {
    value = null;
  }
  return value;
};
GameOrganizationGameStore.displayName = "GameOrganizationGameStore";
const gameOrganizationGameStore = new GameOrganizationGameStore(DispatcherDefault, {
  GAME_ORGANIZATION_LINK_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_FETCH_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleInviteResolveSuccess(invite) {
    invite = invite.invite;
    return storeGame(invite.application.id, invite.game);
  },
  INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleInvitableOrganizationsFetchSuccess(arg0) {
    let flag = false;
    const iter = arg0.gameOrganizations[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (storeGame(nextResult.application.id, nextResult.game)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationGameStore.tsx");

export default gameOrganizationGameStore;
