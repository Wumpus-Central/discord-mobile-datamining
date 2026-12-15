// discord_app/modules/conjure/settings/useConjureSettingPickerOptions.tsx
import PermissionUtilsAll from "../../../utils/PermissionUtils.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import ConjureUtils from "../shared/ConjureUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import StreamerModeStore from "../../../stores/StreamerModeStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import BigFlagUtils from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ ChannelTypes: closure_15, Permissions } = Constants);
let closure_17 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureSettingPickerOptions.tsx");

export default function useConjureSettingPickerOptions(guildId, type) {
  _require = guildId;
  items = [GuildChannelStore];
  const items1 = [guildId, type.type];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let channels = null;
      if (null != closure_0) {
        channels = null;
        if ("channel" === type.type) {
          channels = GuildChannelStore.getChannels(tmp);
        }
      }
      return channels;
    },
    items1,
  );
  let obj = require("initialize");
  let tmp4 = null;
  if ("role" === type.type) {
    tmp4 = guildId;
  }
  conjureGuildRoles = require("conjureGuildPickerSources").useConjureGuildRoles(tmp4);
  let obj2 = require("conjureGuildPickerSources");
  let tmp6 = null;
  if ("user" === type.type) {
    tmp6 = guildId;
  }
  const conjureGuildMemberUsers = require("conjureGuildPickerSources").useConjureGuildMemberUsers(tmp6);
  const tmpResult = require("conjureGuildPickerSources");
  const items2 = [StreamerModeStore];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => StreamerModeStore.hidePersonalInformation,
  );
  const items3 = [stateFromStores, , , , , ,];
  ({ channel_filter: arr4[1], type: arr4[2] } = type);
  items3[3] = guildId;
  items3[4] = stateFromStores1;
  items3[5] = conjureGuildRoles;
  items3[6] = conjureGuildMemberUsers;
  return conjureGuildMemberUsers.useMemo(() => {
    type = type.type;
    if ("channel" === type) {
      let mapped = null;
      if (null != stateFromStores) {
        let result = ConjureUtils.conjureSettingChannels(tmp4, tmp.channel_filter);
        mapped = result.map((id) => {
          const obj = {
            id: id.id,
            label: guildId(conjureGuildRoles[18]).computeChannelName(id, closure_1_13, closure_1_11),
          };
          return obj;
        });
      }
      return mapped;
    } else if ("role" === type) {
      return conjureGuildRoles.map((id) => ({ id: id.id, label: id.name }));
    } else if ("user" === type) {
      return conjureGuildMemberUsers.map((id) => {
        const result = closure_0(conjureGuildRoles[17]).conjureMemberUsername(id, stateFromStores1);
        const obj2 = { id: id.id, label: null };
        const obj = closure_0(conjureGuildRoles[17]);
        obj2.label = closure_0(conjureGuildRoles[19]).getName(guildId, null, id);
        if ("" === result) {
          let obj4 = {};
        } else {
          obj4 = { description: result };
        }
        const merged = Object.assign(obj4);
        return obj2;
      });
    } else {
      return [];
    }
  }, items3);
}
export const MAX_CONJURE_SETTING_PICKS = 25;
export function conjureSettingPickedIds(value) {
  if (Array.isArray(value)) {
    return value;
  } else {
    if (typeof value !== "string") {
      items = [];
    }
    const items1 = [value];
    items = items1;
  }
}
export function withSavedPicks(arr, value, arg2) {
  closure_0 = arr;
  closure_1 = arg2;
  if (Array.isArray(value)) {
    if (0 === value.length) {
      items = [];
      HermesBuiltin.arraySpread(arr, 0);
      let items1 = items;
    } else {
      items1 = [];
      HermesBuiltin.arraySpread(
        arr.filter((id) => !value.includes(id.id)),
        HermesBuiltin.arraySpread(
          value.map((item) => {
            closure_0 = item;
            let found = closure_0.find((id) => id.id === closure_0);
            if (found == null) {
              found = closure_1(item);
            }
            return found;
          }),
          0,
        ),
      );
      const arraySpreadResult3 = HermesBuiltin.arraySpread(
        value.map((item) => {
          closure_0 = item;
          let found = closure_0.find((id) => id.id === closure_0);
          if (found == null) {
            found = closure_1(item);
          }
          return found;
        }),
        0,
      );
    }
    return items1;
  } else {
    if (typeof value !== "string") {
      let items2 = [];
    }
    const items3 = [value];
    items2 = items3;
  }
}
export function withPickCap(items1, first1) {
  closure_0 = first1;
  if (first1.length < 25) {
    items = [];
    HermesBuiltin.arraySpread(items1, 0);
    let mapped = items;
  } else {
    mapped = items1.map((id) => {
      let tmp = id;
      if (!closure_0.includes(id.id)) {
        const obj = {};
        const merged = Object.assign(id);
        obj.disabled = true;
        tmp = obj;
      }
      return tmp;
    });
  }
  return mapped;
}
export function useConjureSettingsGuildId(projectId, flag) {
  _require = projectId;
  closure_1 = flag;
  items = [ConjureProjectStore];
  const items1 = [flag, projectId];
  return require("initialize").useStateFromStores(
    items,
    () => ConjureUtils.conjureSettingsGuildId(ConjureProjectStore.getProject(closure_0), closure_1),
    items1,
  );
}
export function conjureBotCanAccessChannel(type, arg1, user, arg3) {
  if (type.type !== constants.GUILD_VOICE) {
    if (type.type !== tmp.GUILD_STAGE_VOICE) {
      let VIEW_CHANNEL = closure_17;
    }
    if (null != user) {
      if (arg3) {
        const obj3 = { permission: VIEW_CHANNEL, user, context: type };
        return PermissionUtilsAll.can(obj3);
      }
    }
    let deny;
    if (type.permissionOverwrites[arg1] != null) {
      deny = tmp6.deny;
    }
    if (deny == null) {
      deny = BigFlagUtils.EMPTY_FLAG;
    }
    return !BigFlagUtils.hasAny(deny, VIEW_CHANNEL);
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, arg3) {
  _require = projectId;
  closure_1 = guildId;
  closure_2 = isPreview;
  dependencyMap = arg3;
  items = [ConjureProjectStore, closure_5];
  const items1 = [isPreview, projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      if (null == project) {
        return null;
      } else {
        let prop = null;
        if (closure_2) {
          prop = project.preview_application_id;
        }
        if (prop == null) {
          prop = project.application_id;
        }
        const application = ApplicationStore.getApplication(prop);
        let id;
        if (application != null) {
          const bot = application.bot;
          if (bot != null) {
            id = bot.id;
          }
        }
        if (id == null) {
          id = prop;
        }
        return id;
      }
    },
    items1,
  );
  closure_5 = tmp2;
  const items2 = [stateFromStores, guildId, arg3.length > 0];
  const effect = stateFromStores.useEffect(() => {
    let tmp = closure_5;
    if (closure_5) {
      tmp = null != closure_1;
    }
    if (tmp) {
      tmp = null != stateFromStores;
    }
    if (tmp) {
      tmp = !GuildMemberStore.isMember(closure_1, stateFromStores);
    }
    if (tmp) {
      items = [stateFromStores];
      const membersById = GuildActionCreatorsDefault.requestMembersById(closure_1, items);
    }
  }, items2);
  let obj = require("initialize");
  const items3 = [ChannelStore, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, arg3, guildId];
  return require("initialize").useStateFromStores(
    items3,
    () => {
      if (null != closure_1) {
        if (0 !== length.length) {
          guild = guild.getGuild(closure_1);
          sortedRoles = sortedRoles.getSortedRoles(closure_1);
          let isMemberResult = null != stateFromStores;
          if (isMemberResult) {
            isMemberResult = member.isMember(closure_1, tmp6);
          }
          closure_0 = isMemberResult;
          return length.some((item) => {
            const channel = ChannelStore.getChannel(item);
            if (null == channel) {
              return tmp2;
            } else {
              if (channel.type !== constants.GUILD_VOICE) {
                if (channel.type !== tmp6.GUILD_STAGE_VOICE) {
                  let VIEW_CHANNEL = closure_17;
                }
                if (null == stateFromStores) {
                  let deny;
                  if (channel.permissionOverwrites[tmp3] != null) {
                    deny = tmp8.deny;
                  }
                  if (deny == null) {
                    deny = BigFlagUtils.EMPTY_FLAG;
                  }
                  let canResult = !BigFlagUtils.hasAny(deny, VIEW_CHANNEL);
                }
                const obj3 = { permission: VIEW_CHANNEL, user: stateFromStores, context: channel };
                canResult = PermissionUtilsAll.can(obj3);
              }
              VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
            }
          });
        }
      }
      return false;
    },
    items4,
  );
}
