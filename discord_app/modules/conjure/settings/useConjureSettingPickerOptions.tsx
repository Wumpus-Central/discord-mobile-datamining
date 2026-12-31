// discord_app/modules/conjure/settings/useConjureSettingPickerOptions.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import PermissionUtilsAll from "../../../utils/PermissionUtils.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import ConjureUtils from "../shared/ConjureUtils.tsx";
import useIsConjureProjectLive from "../publish/useIsConjureProjectLive.tsx";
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
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import BigFlagUtils from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ ChannelTypes: closure_17, Permissions } = Constants);
let closure_19 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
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
              label: guildId(stateFromStores1[23]).computeChannelName(id, closure_1_14, closure_1_12),
            };
            return obj;
          });
        }
        return mapped;
      } else if ("role" === type) {
        return conjureGuildRoles.map((id) => ({ id: id.id, label: id.name }));
      } else if ("user" === type) {
        return conjureGuildMemberUsers.map((id) => {
          const result = closure_0(stateFromStores1[22]).conjureMemberUsername(id, stateFromStores2);
          const obj2 = { id: id.id, label: null };
          const obj = closure_0(stateFromStores1[22]);
          obj2.label = closure_0(stateFromStores1[24]).getName(guildId, null, id);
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
export function conjureBotCanAccessChannel(type, user, arg2) {
  if ("view" !== arg2) {
    if (type.type !== constants.GUILD_CATEGORY) {
      let VIEW_CHANNEL = closure_19;
    }
    const obj2 = { permission: VIEW_CHANNEL, user, context: type };
    return PermissionUtilsAll.can(obj2);
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
export function conjureChannelBotAccessWarningText(arg0) {
  let num = arg1;
  if (arg1 === undefined) {
    num = 1;
  }
  const count = Math.max(1, num);
  const intl = util.intl;
  if ("view" === arg0) {
    let BudgU2 = _modDef4499.TTkpzz;
  } else {
    BudgU2 = _modDef4499.BudgU2;
  }
  return intl.formatToPlainString(BudgU2, { count });
}
export function conjureSettingsBotApplicationId(preview_guild_id, arg1, arg2) {
  let tmp = arg1;
  if (arg1) {
    tmp = null != preview_guild_id.preview_guild_id;
  }
  if (tmp) {
    tmp = preview_guild_id.preview_guild_id !== preview_guild_id.guild_id;
  }
  if (arg1) {
    if (null != preview_guild_id.preview_application_id) {
      application_id = preview_guild_id.preview_application_id;
    }
    return application_id;
  }
  application_id = preview_guild_id.application_id;
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, memo, channel_access) {
  _require = projectId;
  importDefault = guildId;
  closure_2 = isPreview;
  dependencyMap = memo;
  noop = channel_access;
  let obj = dependencyMap;
  items = [ConjureProjectStore, ConjurePublishStatusStore, stateFromStores];
  const items1 = [channel_access, isPreview, projectId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if (null == closure_4) {
        return null;
      } else {
        const project = ConjureProjectStore.getProject(closure_0);
        if (null == project) {
          return null;
        } else {
          const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
          let publishState;
          if (publishStatus != null) {
            publishState = publishStatus.publishState;
          }
          if (publishState == null) {
            publishState = null;
          }
          let tmp6 = closure_2;
          useIsConjureProjectLive.isConjureProjectLive(project, publishState);
          if (closure_2) {
            tmp6 = null != project.preview_guild_id;
          }
          if (tmp6) {
            tmp6 = project.preview_guild_id !== project.guild_id;
          }
          if (closure_2) {
            if (null != project.preview_application_id) {
              application_id = project.preview_application_id;
            }
            const application = ApplicationStore.getApplication(application_id);
            let id;
            if (application != null) {
              const bot = application.bot;
              if (bot != null) {
                id = bot.id;
              }
            }
            if (id == null) {
              id = application_id;
            }
            return id;
          }
          application_id = project.application_id;
        }
      }
    },
    items1,
  );
  let tmp3 = null != channel_access;
  if (tmp3) {
    tmp3 = memo.length > 0;
  }
  closure_6 = tmp3;
  const items2 = [stateFromStores, guildId, tmp3];
  const effect = noop.useEffect(() => {
    let tmp = closure_6;
    if (closure_6) {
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
  let obj2 = require("initialize");
  const items3 = [closure_6, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, channel_access, memo, guildId];
  if (
    tmpResult.useStateFromStores(
      items3,
      () => {
        let tmp = null != closure_4;
        if (tmp) {
          tmp = null != closure_1;
        }
        if (tmp) {
          tmp = null != stateFromStores;
        }
        if (tmp) {
          tmp = 0 !== memo.length;
        }
        if (tmp) {
          const guild = GuildStore.getGuild(closure_1);
          const sortedRoles = GuildRoleStore.getSortedRoles(closure_1);
          let someResult = GuildMemberStore.isMember(closure_1, stateFromStores);
          if (someResult) {
            someResult = memo.some((item) => {
              channel = channel.getChannel(item);
              if (null == channel) {
                return tmp2;
              } else {
                if ("view" !== channel_access) {
                  if (channel.type !== constants.GUILD_CATEGORY) {
                    let VIEW_CHANNEL = closure_2_19;
                  }
                  const obj2 = { permission: VIEW_CHANNEL, user: tmp3, context: channel };
                  !closure_2(dependencyMap[17]).can(obj2);
                  const obj = closure_2(dependencyMap[17]);
                }
                VIEW_CHANNEL = constants2.VIEW_CHANNEL;
              }
            });
          }
          tmp = someResult;
        }
        return tmp;
      },
      items4,
    )
  ) {
    if (null != channel_access) {
      let num2 = memo.length;
      if (num2 === undefined) {
        num2 = 1;
      }
      const _Math = Math;
      const bound = Math.max(1, num2);
      const intl = tmp(1114).intl;
      if ("view" === channel_access) {
        let BudgU2 = _modDef4499.TTkpzz;
      } else {
        BudgU2 = _modDef4499.BudgU2;
      }
      obj = { count: bound };
      intl.formatToPlainString(BudgU2, obj);
    }
  }
}
