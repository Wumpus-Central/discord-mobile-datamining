// discord_app/modules/guild_automod/GuildAutomodActionCreators.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import GlobalUtils from "../../utils/GlobalUtils.tsx";
import DataUtils from "DataUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import GuildRoleStore from "../../stores/GuildRoleStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";

const require = globalThis.__r;

require = fn;
function _transformClientActionToApiAction(type) {
  const obj = { type: type.type, metadata: DataUtils._transformMetadataToSnakeCase(type.metadata) };
  return obj;
}
function _transformClientRuleToApiRule(id) {
  _require = id;
  const result = require("DataUtils")._transformMetadataToSnakeCase(id.triggerMetadata);
  if (null != result) {
    delete tmp2[tmp];
  }
  const obj3 = {
    id: id.id,
    name: id.name,
    guild_id: id.guildId,
    event_type: id.eventType,
    trigger_type: id.triggerType,
    trigger_metadata: result,
    actions: null,
    enabled: null,
    creator_id: null,
    position: null,
    exempt_channels: null,
    exempt_roles: null,
  };
  const actions = id.actions;
  const found = actions.filter(require("GlobalUtils").isNotNullish);
  obj3.actions = found.map(_transformClientActionToApiAction);
  ({ enabled: obj2.enabled, creatorId: obj2.creator_id, position: obj2.position } = id);
  let exemptChannels = id.exemptChannels;
  if (exemptChannels == null) {
    exemptChannels = [];
  }
  obj3.exempt_channels = Array.from(exemptChannels);
  let exemptRoles = id.exemptRoles;
  if (exemptRoles == null) {
    exemptRoles = [];
  }
  const obj = require("DataUtils");
  obj3.exempt_roles = Array.from(exemptRoles).filter((item) => null != GuildRoleStore.getRole(guildId.guildId, item));
  return obj3;
}
function _transformApiActionToClientAction(type) {
  const obj = { type: type.type, metadata: DataUtils._transformMetadataToCamelCase(type.metadata) };
  return obj;
}
function _transformApiRuletoClientRule(id) {
  id = id.id;
  if (id == null) {
    const _Date = Date;
    id = SnowflakeUtilsDefault.fromTimestamp(Date.now());
  }
  const obj4 = {
    id,
    name: id.name,
    guildId: id.guild_id,
    eventType: id.event_type,
    triggerType: id.trigger_type,
    triggerMetadata: DataUtils._transformMetadataToCamelCase(id.trigger_metadata),
    actions: null,
    enabled: null,
    creatorId: null,
    position: null,
    exemptChannels: null,
    exemptRoles: null,
  };
  const actions = id.actions;
  const found = actions.filter(GlobalUtils.isNotNullish);
  obj4.actions = found.map(_transformApiActionToClientAction);
  ({ enabled: obj2.enabled, creator_id: obj2.creatorId, position: obj2.position } = id);
  let exempt_channels = id.exempt_channels;
  if (exempt_channels == null) {
    exempt_channels = [];
  }
  obj4.exemptChannels = new Set(exempt_channels);
  let exempt_roles = id.exempt_roles;
  if (exempt_roles == null) {
    exempt_roles = [];
  }
  set = new Set(exempt_channels);
  obj4.exemptRoles = new Set(exempt_roles);
  if (null != obj4.triggerMetadata) {
    const triggerMetadata = obj4.triggerMetadata;
    delete tmp2[tmp];
  }
  return obj4;
}
let closure_14 = async function _validateAutomodRule(arg0) {
  let guildId = arg0;
  c3 = 0;
  c4 = 0;
  return (async (arg0) => {
    closure_2 = tmp3;
    closure_1 = tmp2;
    const HTTP = require("HTTPUtils").HTTP;
    const request = {
      url: closure_2_8.GUILD_AUTOMOD_VALIDATE_RULE(guildId.guildId),
      body: _transformClientRuleToApiRule(guildId),
      rejectWithError: null,
    };
    _transformClientRuleToApiRule(guildId);
    request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
    await HTTP.post(request);
    closure_129_0 = value;
    return closure_130_0(closure_130_2[5])._transformMetadataToCamelCase(closure_129_0.body);
  })();
};
let closure_15 = async function _createAutomodRule(arg0) {
  let guildId = arg0;
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
    delete tmp3[tmp2];
    closure_1 = _transformApiRuletoClientRule;
    const HTTP = require("HTTPUtils").HTTP;
    const request = {
      url: closure_2_8.GUILD_AUTOMOD_RULES(guildId.guildId),
      body: _transformClientRuleToApiRule(guildId),
      rejectWithError: null,
    };
    _transformClientRuleToApiRule(guildId);
    request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
    await HTTP.post(request);
    return closure_1(value.body);
  })();
};
let closure_16 = async function _updateAutomodRule() {
  importDefault = _transformApiRuletoClientRule;
  const HTTP = require("HTTPUtils").HTTP;
  const request = {
    url: React5.GUILD_AUTOMOD_RULE(_require.guildId, _require.id),
    body: _transformClientRuleToApiRule(_require),
    rejectWithError: null,
  };
  _transformClientRuleToApiRule(_require);
  request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
  await HTTP.patch(request);
  return importDefault(value.body);
};
let closure_17 = async function _deleteAutomodRule() {
  const HTTP = require("HTTPUtils").HTTP;
  await HTTP.del({
    url: closure_2_8.GUILD_AUTOMOD_RULE(closure_1, closure_0),
    rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
  });
  return true;
};
let closure_18 = async function _fetchAutomodRules(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp2;
          closure_1 = tmp5;
          closure_129_0 = undefined;
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = {
            url: React5.GUILD_AUTOMOD_RULES(closure_0),
            rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
          };
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        closure_129_0 = value;
        const _Array = Array;
        if (Array.isArray(closure_129_0.body)) {
          const body = closure_129_0.body;
          const mapped = body.map(closure_130_13);
        } else {
          items = [];
        }
        c4 = 3;
      }
    } catch (tmp14) {
      c4 = tmp;
      throw tmp14;
    }
  }
};
let closure_19 = async function _executeAlertAction() {
  closure_1 = arg1;
  c4 = 0;
  c3 = 0;
  return (async (arg0, value, arg2) => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else if (PermissionStore.can(constants.MANAGE_MESSAGES, closure_1)) {
            const HTTP = require("HTTPUtils").HTTP;
            const request = {
              url: closure_2_8.GUILD_AUTOMOD_ALERT_ACTION(closure_1.guild_id),
              body: null,
              rejectWithError: null,
            };
            const obj5 = { message_id, channel_id: closure_1.id, alert_action_type };
            request.body = obj5;
            request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
            c4 = 1;
            c3 = 1;
            const obj6 = { value: HTTP.post(request), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp8) {
        c3 = tmp;
        throw tmp8;
      }
    }
  })();
};
const Constants = fn(1071);
({ AnalyticEvents: metroImportDefault, Endpoints: closure_8, Permissions: closure_9 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_automod/GuildAutomodActionCreators.tsx");

export function validateAutomodRule() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createAutomodRule() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function updateAutomodRule() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function deleteAutomodRule() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchAutomodRules() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function executeAlertAction() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function removeMentionRaidRestrictionWithFeedback(arg0, arg1, arg2) {
  _require = arg0;
  closure_1 = arg1;
  dependencyMap = arg2;
  closure_3 = async function _onConfirm() {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        dependencyMap = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj4 = { feedback_type: tmp2(8428).Feedback.MENTION_RAID_REMOVE_RESTRICTION, decision_id };
            tmp2(5621).trackWithMetadata(constants.GUILD_AUTOMOD_FEEDBACK, obj4);
            const HTTP = tmp2(1287).HTTP;
            const obj6 = { url: closure_1_8.GUILD_AUTOMOD_CLEAR_MENTION_RAID(_require), rejectWithError: true };
            c1 = 1;
            dependencyMap = 1;
            const obj7 = { value: HTTP.post(obj6), done: false };
            return obj7;
          }
        } else if (arg0 === 1) {
          dependencyMap = 3;
          throw value;
        } else if (arg0 === 2) {
          dependencyMap = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_2();
          dependencyMap = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp9) {
        dependencyMap = tmp;
        throw tmp9;
      }
    }
  };
  const guild = GuildStore.getGuild(arg0);
  let canResult = null != guild;
  if (canResult) {
    canResult = PermissionStore.can(constants.MANAGE_GUILD, guild);
  }
  if (canResult) {
    const result = require("GuildAutomodActionActionCreators").openConfirmRemoveMentionRaid(function onConfirm() {
      const self = this;
      const apply = closure_3.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    });
    let obj = require("GuildAutomodActionActionCreators");
  }
}
export function clearMentionRaidDetected(guildId) {
  DispatcherDefault.dispatch({ type: "AUTO_MODERATION_MENTION_RAID_NOTICE_DISMISS", guildId });
}
