// discord_app/modules/conjure/rail/ConjureRailActionCreators.tsx
import router_utils from "../../routing/router_utils.tsx";
import UserSettingsProtoActionCreators from "../../user_settings/UserSettingsProtoActionCreators.tsx";
import conjurePageRoutes from "../pages/conjurePageRoutes.tsx";
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore.tsx";

require = fn;
let c1 = importDefault;
const UserSettingsTypes = fn(1081).UserSettingsTypes;
let closure_129_0 = new Set();
let closure_129_1 = null;
let closure_7 = {
  emit(arg0) {
    c1 = arg0;
    for (const item10006 of require) {
      let item10006Result = item10006(arg0);
      continue;
    }
  },
  clear(arg0) {
    let tmp = null != arg0;
    if (tmp) {
      tmp = c1 !== arg0;
    }
    if (!tmp) {
      c1 = null;
    }
  },
  subscribe(arg0, fn) {
    _require = arg0;
    c1 = fn;
    if (null == arg0) {
      return () => {};
    } else {
      if (c1 === arg0) {
        c1 = null;
        fn();
      }
      function listener(arg0) {
        if (arg0 === closure_0) {
          _null = null;
          _null();
        }
      }
      _require.add(listener);
      return () => {
        require.delete(listener);
      };
    }
  },
};
let set = new Set();
let closure_130_0 = new Set();
let closure_130_1 = null;
let closure_8 = {
  emit(arg0) {
    c1 = arg0;
    for (const item10006 of require) {
      let item10006Result = item10006(arg0);
      continue;
    }
  },
  clear(arg0) {
    let tmp = null != arg0;
    if (tmp) {
      tmp = c1 !== arg0;
    }
    if (!tmp) {
      c1 = null;
    }
  },
  subscribe(arg0, fn) {
    _require = arg0;
    c1 = fn;
    if (null == arg0) {
      return () => {};
    } else {
      if (c1 === arg0) {
        c1 = null;
        fn();
      }
      function listener(arg0) {
        if (arg0 === closure_0) {
          _null = null;
          _null();
        }
      }
      _require.add(listener);
      return () => {
        require.delete(listener);
      };
    }
  },
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/ConjureRailActionCreators.tsx");

export function pinConjureAppToRail(id) {
  _require = id;
  if (obj.isValidFixed64Id(id)) {
    if (UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS)) {
      let pinnedProjectIds = ConjurePinnedAppsStore.getPinnedProjectIds();
      let str = "already_pinned";
      if (!pinnedProjectIds.includes(id)) {
        let str2 = "limit_reached";
        if (pinnedProjectIds.length < tmp(7995).MAX_PINNED_CONJURE_APPS) {
          const PreloadedUserSettingsActionCreators = tmp(5231).PreloadedUserSettingsActionCreators;
          PreloadedUserSettingsActionCreators.updateAsync(
            "conjure",
            async (pinnedProjectIds) => {
              pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
              if (!pinnedProjectIds.includes(closure_0)) {
                if (pinnedProjectIds.pinnedProjectIds.length < conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS) {
                  items = [];
                  items[HermesBuiltin.arraySpread(pinnedProjectIds.pinnedProjectIds, 0)] = closure_0;
                  pinnedProjectIds.pinnedProjectIds = items;
                }
              }
              return false;
            },
            tmp(5231).UserSettingsDelay.INFREQUENT_USER_ACTION,
          );
          str2 = "pinned";
        }
        str = str2;
      }
      return str;
    }
  }
  return "unavailable";
}
export function unpinConjureAppFromRail(item) {
  closure_0 = item;
  const id = AuthenticationStore.getId();
  let result = null != id;
  if (result) {
    const _Set = Set;
    items = [item];
    set = new Set(items);
    result = conjureLegacyPinnedApps.removeLegacyPinnedProjectIds(id, set);
  }
  if (result) {
    _null(572).dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
    const obj2 = _null(572);
  }
  let isValidFixed64IdResult = conjureLegacyPinnedApps.isValidFixed64Id(item);
  if (isValidFixed64IdResult) {
    isValidFixed64IdResult = UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS);
  }
  if (isValidFixed64IdResult) {
    const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
    PreloadedUserSettingsActionCreators.updateAsync(
      "conjure",
      async (pinnedProjectIds) => {
        pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
        if (pinnedProjectIds.includes(closure_0)) {
          const pinnedProjectIds1 = pinnedProjectIds.pinnedProjectIds;
          pinnedProjectIds.pinnedProjectIds = pinnedProjectIds1.filter((item) => item !== item);
        } else {
          return false;
        }
      },
      UserSettingsProtoActionCreators.UserSettingsDelay.INFREQUENT_USER_ACTION,
    );
  }
}
export function openConjurePinnedApp(arg0, edit) {
  edit = undefined;
  if (edit != null) {
    edit = edit.edit;
  }
  if (true === edit) {
    closure_8.clear();
    closure_7.emit(arg0);
  } else {
    closure_7.clear(arg0);
    let openBotChat;
    if (edit != null) {
      openBotChat = edit.openBotChat;
    }
    if (true === openBotChat) {
      closure_8.emit(arg0);
    } else {
      closure_8.clear(arg0);
    }
  }
  const obj = router_utils;
  obj.transitionTo(conjurePageRoutes.conjureAppRoute(arg0));
}
export function subscribeConjurePinnedAppEdit(arg0, arg1) {
  return closure_7.subscribe(arg0, arg1);
}
export function subscribeConjurePinnedAppBotChat(arg0, arg1) {
  return closure_8.subscribe(arg0, arg1);
}
