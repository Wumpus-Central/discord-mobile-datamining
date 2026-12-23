// discord_app/modules/conjure/settings/useConjureSettingPickerOptions.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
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
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import StreamerModeStore from "../../../stores/StreamerModeStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import BigFlagUtils from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";

const require = globalThis.__r;

require = fn;
function conjureBotCanAccessChannel(channel, arg1, stateFromStores, isMemberResult) {
  if (channel.type !== constants.GUILD_VOICE) {
    if (channel.type !== constants.GUILD_STAGE_VOICE) {
      if (channel.type !== constants.GUILD_CATEGORY) {
        let VIEW_CHANNEL = closure_18;
      }
      if (null != stateFromStores) {
        if (isMemberResult) {
          const obj3 = { permission: VIEW_CHANNEL, user: stateFromStores, context: channel };
          return PermissionUtilsAll.can(obj3);
        }
      }
      let deny;
      if (channel.permissionOverwrites[arg1] != null) {
        deny = tmp6.deny;
      }
      if (deny == null) {
        deny = BigFlagUtils.EMPTY_FLAG;
      }
      return !BigFlagUtils.hasAny(deny, VIEW_CHANNEL);
    }
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
const Constants = fn(1071);
({ ChannelTypes: closure_16, Permissions } = Constants);
let closure_18 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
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
  const items2 = [PermissionStore];
  const items3 = [, ,];
  ({ channel_filter: arr4[0], type: arr4[1] } = type);
  items3[2] = guildId;
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let num = 0;
      if (null != closure_0) {
        num = 0;
        if ("channel" === type.type) {
          num = 0;
          if ("category" === type.channel_filter) {
            num = PermissionStore.getGuildVersion(tmp);
          }
        }
      }
      return num;
    },
    items3,
  );
  let obj2 = require("initialize");
  let tmp5 = null;
  if ("role" === type.type) {
    tmp5 = guildId;
  }
  const conjureGuildRoles = require("conjureGuildPickerSources").useConjureGuildRoles(tmp5);
  const obj3 = require("conjureGuildPickerSources");
  let tmp7 = null;
  if ("user" === type.type) {
    tmp7 = guildId;
  }
  const conjureGuildMemberUsers = require("conjureGuildPickerSources").useConjureGuildMemberUsers(tmp7);
  const tmpResult = require("conjureGuildPickerSources");
  const items4 = [StreamerModeStore];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => StreamerModeStore.hidePersonalInformation,
  );
  const items5 = [stateFromStores, , , , , , ,];
  ({ channel_filter: arr6[1], type: arr6[2] } = type);
  items5[3] = guildId;
  items5[4] = stateFromStores2;
  items5[5] = stateFromStores1;
  items5[6] = conjureGuildRoles;
  items5[7] = conjureGuildMemberUsers;
  return conjureGuildRoles.useMemo(() => {
    if (stateFromStores1 < 0) {
      return null;
    } else {
      type = type.type;
      if ("channel" === type) {
        let mapped = null;
        if (null != stateFromStores) {
          let result = ConjureUtils.conjureSettingChannels(tmp3, tmp8.channel_filter);
          mapped = result.map((id) => {
            const obj = {
              id: id.id,
              label: guildId(stateFromStores1[21]).computeChannelName(id, closure_1_14, closure_1_12),
            };
            return obj;
          });
        }
        return mapped;
      } else if ("role" === type) {
        return conjureGuildRoles.map((id) => ({ id: id.id, label: id.name }));
      } else if ("user" === type) {
        return conjureGuildMemberUsers.map((id) => {
          const result = closure_0(stateFromStores1[20]).conjureMemberUsername(id, stateFromStores2);
          const obj2 = { id: id.id, label: null };
          const obj = closure_0(stateFromStores1[20]);
          obj2.label = closure_0(stateFromStores1[22]).getName(guildId, null, id);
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
    }
  }, items5);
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
export { conjureBotCanAccessChannel };
export function conjureChannelBotAccessWarningText(str) {
  let trimmed;
  if (str != null) {
    trimmed = str.trim();
  }
  if (null != trimmed) {
    if ("" !== trimmed) {
      const intl2 = util.intl;
      const obj = { botName: trimmed };
      let formatToPlainStringResult = intl2.formatToPlainString(_modDef4499["6u+3yl"], obj);
    }
    return formatToPlainStringResult;
  }
  const intl = util.intl;
  formatToPlainStringResult = intl.string(_modDef4499.BudgU2);
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, memo) {
  _require = projectId;
  importDefault = guildId;
  closure_2 = isPreview;
  dependencyMap = memo;
  let intl = _require;
  let obj = dependencyMap;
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
  const items2 = [stateFromStores, guildId, memo.length > 0];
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
  const obj2 = require("initialize");
  const items3 = [stateFromStores1, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, memo, guildId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items3,
    () => {
      if (null != closure_1) {
        if (0 !== memo.length) {
          guild = guild.getGuild(closure_1);
          sortedRoles = sortedRoles.getSortedRoles(closure_1);
          let isMemberResult = null != stateFromStores;
          if (isMemberResult) {
            isMemberResult = member.isMember(closure_1, tmp6);
          }
          closure_0 = isMemberResult;
          return memo.some((item) => {
            const channel = ChannelStore.getChannel(item);
            let tmp2 = null != channel;
            if (tmp2) {
              tmp2 = !conjureBotCanAccessChannel(channel, closure_1, stateFromStores, isMemberResult);
            }
            return tmp2;
          });
        }
      }
      return false;
    },
    items4,
  );
  const obj3 = require("initialize");
  const items5 = [ConjureProjectStore, closure_5, UserStore];
  const items6 = [stateFromStores, isPreview, stateFromStores1, projectId];
  const str = require("initialize").useStateFromStores(
    items5,
    () => {
      if (stateFromStores1) {
        const project = ConjureProjectStore.getProject(closure_0);
        if (null == project) {
          return null;
        } else {
          let prop = null;
          if (closure_2) {
            prop = project.preview_application_id;
          }
          application_id = prop;
          if (prop == null) {
            application_id = project.application_id;
          }
          const application = ApplicationStore.getApplication(application_id);
          let user = null;
          if (null != stateFromStores) {
            user = UserStore.getUser(tmp9);
          }
          const trimmed = project.name.trim();
          let tmp13 = null;
          if ("" !== trimmed) {
            let combined = trimmed;
            if (null != prop) {
              combined = trimmed;
              if (prop !== project.application_id) {
                const _HermesInternal = HermesInternal;
                combined = "" + trimmed + " (Preview)";
              }
            }
            tmp13 = combined;
          }
          let username;
          if (user != null) {
            username = user.username;
          }
          if (username == null) {
            let username1;
            if (application != null) {
              const bot = application.bot;
              if (bot != null) {
                username1 = bot.username;
              }
            }
            username = username1;
          }
          if (username == null) {
            let name;
            if (application != null) {
              name = application.name;
            }
            username = name;
          }
          if (username == null) {
            username = tmp13;
          }
          return username;
        }
      } else {
        return null;
      }
    },
    items6,
  );
  if (stateFromStores1) {
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (null == trimmed) {
      const intl2 = intl(1114).intl;
      let stringResult = intl2.string(_modDef4499.BudgU2);
    }
    intl = intl(1114).intl;
    obj = { botName: trimmed };
    stringResult = intl.formatToPlainString(_modDef4499["6u+3yl"], obj);
  }
}
