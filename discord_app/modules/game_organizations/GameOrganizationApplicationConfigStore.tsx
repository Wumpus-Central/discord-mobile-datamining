// discord_app/modules/game_organizations/GameOrganizationApplicationConfigStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import GameOrganizationInviteConstants from "../game_organization_invites/GameOrganizationInviteConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function storeConfig(id, application_config) {
  value = map.get(id);
  let displayNoun;
  if (value != null) {
    displayNoun = value.displayNoun;
  }
  let flag = displayNoun !== application_config.display_noun;
  if (!flag) {
    let characterMode;
    if (value != null) {
      characterMode = value.characterMode;
    }
    flag = characterMode !== application_config.character_mode;
  }
  if (flag) {
    const _Map = Map;
    map = new Map(map);
    ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = application_config);
    const result = map.set(id, { displayNoun: null, characterMode: null });
    flag = true;
    const obj = { displayNoun: null, characterMode: null };
  }
  return flag;
}
function handleOrganizationUpdate(applicationConfig) {
  applicationConfig = applicationConfig.applicationConfig;
  const applicationId = applicationConfig.gameOrganization.applicationId;
  value = map.get(applicationId);
  let displayNoun;
  if (value != null) {
    displayNoun = value.displayNoun;
  }
  let flag = displayNoun !== applicationConfig.display_noun;
  if (!flag) {
    let characterMode;
    if (value != null) {
      characterMode = value.characterMode;
    }
    flag = characterMode !== applicationConfig.character_mode;
  }
  if (flag) {
    const _Map = Map;
    map = new Map(map);
    ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = applicationConfig);
    const result = map.set(applicationId, { displayNoun: null, characterMode: null });
    flag = true;
    const obj = { displayNoun: null, characterMode: null };
  }
  return flag;
}
let closure_0 = {
  displayNoun: GameOrganizationInviteConstants.GameOrganizationDisplayNouns.GUILD,
  characterMode: GameOrganizationInviteConstants.GameOrganizationCharacterMode.SINGLE,
};
let map = new Map();
const OfflineCacheStore = initializeDefault.OfflineCacheStore;
class GameOrganizationApplicationConfigStore extends OfflineCacheStore {}
const prototype = GameOrganizationApplicationConfigStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  let obj = arg0;
  if (arg0 == null) {
    obj = {};
  }
  map = new Map(Object.entries(obj));
};
prototype["getUserAgnosticState"] = function getUserAgnosticState() {
  return Object.fromEntries(map);
};
prototype["getConfigs"] = function getConfigs() {
  return map;
};
prototype["getConfig"] = function getConfig(arg0) {
  value = undefined;
  if (null != arg0) {
    value = map.get(arg0);
  }
  if (value == null) {
    value = closure_0;
  }
  return value;
};
GameOrganizationApplicationConfigStore.displayName = "GameOrganizationApplicationConfigStore";
GameOrganizationApplicationConfigStore.persistKey = "GameOrganizationApplicationConfigStore";
const gameOrganizationApplicationConfigStore = new GameOrganizationApplicationConfigStore(DispatcherDefault, {
  GAME_ORGANIZATION_LINK_SUCCESS: handleOrganizationUpdate,
  GAME_ORGANIZATION_FETCH_SUCCESS: handleOrganizationUpdate,
  LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleLinkableOrganizationsFetchSuccess(arg0) {
    ({ applicationId, applicationConfig } = arg0);
    value = map.get(applicationId);
    let displayNoun;
    if (value != null) {
      displayNoun = value.displayNoun;
    }
    let flag = displayNoun !== applicationConfig.display_noun;
    if (!flag) {
      let characterMode;
      if (value != null) {
        characterMode = value.characterMode;
      }
      flag = characterMode !== applicationConfig.character_mode;
    }
    if (flag) {
      const _Map = Map;
      map = new Map(map);
      ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = applicationConfig);
      const result = map.set(applicationId, { displayNoun: null, characterMode: null });
      flag = true;
      const obj = { displayNoun: null, characterMode: null };
    }
    return flag;
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleInviteResolveSuccess(invite) {
    invite = invite.invite;
    const id = invite.application.id;
    const application_config = invite.application_config;
    value = map.get(id);
    let displayNoun;
    if (value != null) {
      displayNoun = value.displayNoun;
    }
    let flag = displayNoun !== application_config.display_noun;
    if (!flag) {
      let characterMode;
      if (value != null) {
        characterMode = value.characterMode;
      }
      flag = characterMode !== application_config.character_mode;
    }
    if (flag) {
      const _Map = Map;
      map = new Map(map);
      ({ display_noun: obj2.displayNoun, character_mode: obj2.characterMode } = application_config);
      const result = map.set(id, { displayNoun: null, characterMode: null });
      flag = true;
      const obj = { displayNoun: null, characterMode: null };
    }
    return flag;
  },
  INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleInvitableOrganizationsFetchSuccess(arg0) {
    let flag = false;
    const iter = arg0.gameOrganizations[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (storeConfig(nextResult.application.id, nextResult.application_config)) {
        flag = true;
      }
      continue;
    }
    return flag;
  },
});
let result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationApplicationConfigStore.tsx");

export default gameOrganizationApplicationConfigStore;
