// discord_app/modules/application_commands/ApplicationCommandAutocompleteStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import Server from "../../flow/Server.tsx";
import AppAnalyticsUtils from "../app_analytics/AppAnalyticsUtils.tsx";
import ApplicationCommandStore from "ApplicationCommandStore.tsx";

require = fn;
function getOrCreateChannelState(id) {
  if (!map1.has(id)) {
    const activeCommand = ApplicationCommandStore.getActiveCommand(id);
    id = undefined;
    if (activeCommand != null) {
      id = activeCommand.id;
    }
    const obj3 = {
      commandId: id,
      optionName: ApplicationCommandStore.getActiveOptionName(id),
      optionNameToAutocompleteQueries: null,
      optionNameToLastResults: null,
      optionNameToNonce: null,
      optionNameToLastQuery: null,
      optionNameToContextKey: null,
      optionNameToFailedQuery: null,
      lastErrored: false,
      lastResponseNonce: "unicodeVersion",
    };
    const _Map = Map;
    map = new Map();
    obj3.optionNameToAutocompleteQueries = map;
    const _Map2 = Map;
    map1 = new Map();
    obj3.optionNameToLastResults = map1;
    const _Map3 = Map;
    map2 = new Map();
    obj3.optionNameToNonce = map2;
    const _Map4 = Map;
    const map3 = new Map();
    obj3.optionNameToLastQuery = map3;
    const _Map5 = Map;
    const map4 = new Map();
    obj3.optionNameToContextKey = map4;
    const _Map6 = Map;
    const map5 = new Map();
    obj3.optionNameToFailedQuery = map5;
    const result = obj.set(id, obj3);
  }
  return map1.get(id);
}
function handleInit() {
  map.clear();
  map1.clear();
  return true;
}
function handleSetActiveCommand(arg0) {
  ({ channelId, command } = arg0);
  if (command != null) {
    const id = command.id;
  }
  const activeOptionName = ApplicationCommandStore.getActiveOptionName(channelId);
  value = map1.get(channelId);
  let tmp3 = null != value;
  if (tmp3) {
    tmp3 = id !== value.commandId || activeOptionName !== value.optionName;
    const tmp4 = id !== value.commandId || activeOptionName !== value.optionName;
  }
  if (tmp3) {
    if (tmp5) {
      value.optionNameToLastResults.clear();
      const optionNameToNonce = value.optionNameToNonce;
      optionNameToNonce.clear();
      const optionNameToLastQuery = value.optionNameToLastQuery;
      optionNameToLastQuery.clear();
      const optionNameToContextKey = value.optionNameToContextKey;
      optionNameToContextKey.clear();
      const optionNameToFailedQuery = value.optionNameToFailedQuery;
      optionNameToFailedQuery.clear();
      const optionNameToAutocompleteQueries = value.optionNameToAutocompleteQueries;
      optionNameToAutocompleteQueries.clear();
      const optionNameToLastResults = value.optionNameToLastResults;
    }
    value.lastErrored = false;
    value.commandId = id;
    value.optionName = activeOptionName;
    tmp5 = null != id && id !== value.commandId;
  }
}
const AnalyticEvents = fn(1071).AnalyticEvents;
let map = new Map();
let map1 = new Map();
let map2 = new Map();
const PlatformUtils = fn(1382);
let closure_8 = PlatformUtils.isDesktop();
const Store = initializeDefault.Store;
class ApplicationCommandAutocompleteStore extends Store {}
const prototype = ApplicationCommandAutocompleteStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ApplicationCommandStore);
};
prototype["getLastErrored"] = function getLastErrored(id) {
  return getOrCreateChannelState(id).lastErrored;
};
prototype["getAutocompleteFailed"] = function getAutocompleteFailed(id, name, query) {
  const optionNameToFailedQuery = getOrCreateChannelState(id).optionNameToFailedQuery;
  return optionNameToFailedQuery.get(name) === query;
};
prototype["getAutocompleteChoices"] = function getAutocompleteChoices(id, name, query) {
  const optionNameToAutocompleteQueries = getOrCreateChannelState(id).optionNameToAutocompleteQueries;
  value = optionNameToAutocompleteQueries.get(name);
  let value2;
  if (value != null) {
    value2 = value.get(query);
  }
  return value2;
};
prototype["getAutocompleteLastChoices"] = function getAutocompleteLastChoices(id, name) {
  return getOrCreateChannelState(id).optionNameToLastResults.get(name);
};
prototype["getLastResponseNonce"] = function getLastResponseNonce(id) {
  return getOrCreateChannelState(id).lastResponseNonce;
};
ApplicationCommandAutocompleteStore.displayName = "ApplicationCommandAutocompleteStore";
const applicationCommandAutocompleteStore = new ApplicationCommandAutocompleteStore(DispatcherDefault, {
  CONNECTION_OPEN: handleInit,
  LOGOUT: handleInit,
  CHANNEL_SELECT: handleInit,
  APPLICATION_COMMAND_AUTOCOMPLETE_REQUEST: function handleApplicationCommandAutocompleteRequest(arg0) {
    ({ nonce, channelId, query, name, contextKey } = arg0);
    const tmp = getOrCreateChannelState(channelId);
    const optionNameToContextKey = tmp.optionNameToContextKey;
    if (optionNameToContextKey.get(name) !== contextKey) {
      const optionNameToContextKey2 = tmp.optionNameToContextKey;
      const result = optionNameToContextKey2.set(name, contextKey);
      const optionNameToAutocompleteQueries = tmp.optionNameToAutocompleteQueries;
      optionNameToAutocompleteQueries.delete(name);
      tmp.optionNameToLastResults.delete(name);
      const optionNameToLastQuery = tmp.optionNameToLastQuery;
      optionNameToLastQuery.delete(name);
      const optionNameToLastResults = tmp.optionNameToLastResults;
    }
    const optionNameToLastQuery2 = tmp.optionNameToLastQuery;
    if (optionNameToLastQuery2.get(name) === query) {
      return false;
    } else {
      const optionNameToLastQuery3 = tmp.optionNameToLastQuery;
      const result1 = optionNameToLastQuery3.set(name, query);
      const optionNameToAutocompleteQueries2 = tmp.optionNameToAutocompleteQueries;
      value = optionNameToAutocompleteQueries2.get(name);
      let value3;
      if (value != null) {
        value3 = value.get(query);
      }
      if (null != value3) {
        tmp.lastErrored = false;
        const result2 = tmp.optionNameToLastResults.set(name, value3);
        return true;
      } else {
        const optionNameToNonce2 = tmp.optionNameToNonce;
        const value4 = optionNameToNonce2.get(name);
        if (null != value4) {
          map.delete(value4);
        }
        const obj = { channelId, query, name };
        const result3 = map.set(nonce, obj);
        const _Date = Date;
        const date = new Date();
        const result4 = map2.set(nonce, date);
        const optionNameToNonce = tmp.optionNameToNonce;
        const result5 = optionNameToNonce.set(name, nonce);
        const optionNameToFailedQuery = tmp.optionNameToFailedQuery;
        optionNameToFailedQuery.delete(name);
        let flag;
        if (tmp.lastErrored) {
          tmp.lastErrored = false;
          flag = true;
        }
        return flag;
      }
    }
  },
  APPLICATION_COMMAND_AUTOCOMPLETE_RESPONSE: function handleApplicationCommandAutocompleteResponse(arg0) {
    ({ choices, nonce } = arg0);
    closure_0 = undefined;
    value = map.get(nonce);
    if (null == value) {
      return false;
    } else {
      obj.delete(nonce);
      const tmp28 = getOrCreateChannelState(value.channelId);
      const optionNameToAutocompleteQueries3 = tmp28.optionNameToAutocompleteQueries;
      if (null == optionNameToAutocompleteQueries3.get(value.name)) {
        const optionNameToAutocompleteQueries = tmp28.optionNameToAutocompleteQueries;
        const _Map = Map;
        map = new Map();
        const result = optionNameToAutocompleteQueries.set(value.name, map);
      }
      let tmp8 = closure_8;
      if (closure_8) {
        const activeOption = ApplicationCommandStore.getActiveOption(value.channelId);
        let type;
        if (activeOption != null) {
          type = activeOption.type;
        }
        tmp8 = type === Server.ApplicationCommandOptionType.INTEGER;
      }
      closure_0 = tmp8;
      let mapped;
      if (choices != null) {
        mapped = choices.map((item) => {
          ({ value, name_localized, name } = item);
          if (name_localized == null) {
            name_localized = name;
          }
          const obj = { displayName: name_localized, name, value: null };
          let NumberResult = value;
          if (closure_0) {
            const _Number = Number;
            NumberResult = Number(value);
          }
          obj.value = NumberResult;
          return obj;
        });
      }
      if (mapped == null) {
        mapped = [];
      }
      const value3 = map2.get(nonce);
      let num = 0;
      if (null != value3) {
        const _Date = Date;
        const date = new Date();
        const time = date.getTime();
        num = time - value3.getTime();
      }
      const obj3 = { duration_ms: num, error: false, num_options: mapped.length };
      AppAnalyticsUtils.trackWithMetadata(
        AnalyticEvents.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE,
        obj3,
      );
      map2.delete(nonce);
      const optionNameToAutocompleteQueries2 = tmp28.optionNameToAutocompleteQueries;
      const value4 = optionNameToAutocompleteQueries2.get(value.name);
      if (value4 != null) {
        const result1 = value4.set(value.query, mapped);
      }
      const optionNameToLastQuery = tmp28.optionNameToLastQuery;
      if (optionNameToLastQuery.get(value.name) === value.query) {
        tmp28.lastErrored = false;
        const result2 = tmp28.optionNameToLastResults.set(value.name, mapped);
        const optionNameToLastResults = tmp28.optionNameToLastResults;
      }
      tmp28.lastResponseNonce = nonce;
      return true;
    }
    obj = map;
  },
  INTERACTION_FAILURE: function handleInteractionFailure(nonce) {
    nonce = nonce.nonce;
    if (null == nonce) {
      return false;
    } else {
      value = map.get(nonce);
      if (null == value) {
        return false;
      } else {
        map.delete(nonce);
        const value2 = map2.get(nonce);
        let num = 0;
        if (null != value2) {
          const _Date = Date;
          const date = new Date();
          const time = date.getTime();
          num = time - value2.getTime();
        }
        const obj = { duration_ms: num, error: true };
        AppAnalyticsUtils.trackWithMetadata(
          AnalyticEvents.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE,
          obj,
        );
        map2.delete(nonce);
        const tmp12 = getOrCreateChannelState(value.channelId);
        tmp12.lastErrored = true;
        const optionNameToNonce = tmp12.optionNameToNonce;
        if (optionNameToNonce.get(value.name) === nonce) {
          const optionNameToFailedQuery = tmp12.optionNameToFailedQuery;
          const result = optionNameToFailedQuery.set(value.name, value.query);
        }
        return true;
      }
    }
  },
  APPLICATION_COMMAND_SET_ACTIVE_COMMAND: handleSetActiveCommand,
  APP_LAUNCHER_SET_ACTIVE_COMMAND: handleSetActiveCommand,
  APPLICATION_COMMAND_UPDATE_CHANNEL_STATE: function handleUpdateChannelState(arg0) {
    ({ channelId, command } = arg0);
    if (command != null) {
      const id = command.id;
    }
    const activeOptionName = ApplicationCommandStore.getActiveOptionName(channelId);
    value = map1.get(channelId);
    let tmp3 = null != value;
    if (tmp3) {
      tmp3 = id !== value.commandId || activeOptionName !== value.optionName;
      const tmp4 = id !== value.commandId || activeOptionName !== value.optionName;
    }
    if (tmp3) {
      if (tmp5) {
        value.optionNameToLastResults.clear();
        const optionNameToNonce = value.optionNameToNonce;
        optionNameToNonce.clear();
        const optionNameToLastQuery = value.optionNameToLastQuery;
        optionNameToLastQuery.clear();
        const optionNameToContextKey = value.optionNameToContextKey;
        optionNameToContextKey.clear();
        const optionNameToFailedQuery = value.optionNameToFailedQuery;
        optionNameToFailedQuery.clear();
        const optionNameToAutocompleteQueries = value.optionNameToAutocompleteQueries;
        optionNameToAutocompleteQueries.clear();
        const optionNameToLastResults = value.optionNameToLastResults;
      }
      value.lastErrored = false;
      value.commandId = id;
      value.optionName = activeOptionName;
      tmp5 = null != id && id !== value.commandId;
    }
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/application_commands/ApplicationCommandAutocompleteStore.tsx");

export default applicationCommandAutocompleteStore;
