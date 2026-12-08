// discord_app/modules/conjure/publish/useConjurePublishReview.tsx
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import conjureBotPermissions from "conjureBotPermissions.tsx";
import ChannelPermissionsUtils from "../../channel_permissions/ChannelPermissionsUtils.tsx";
import conjurePublishReview from "conjurePublishReview.tsx";
import useConjureAppIdentityDraftDefault from "../identity/useConjureAppIdentityDraft.tsx";
import useConjurePreviewDevicePermissionsDefault from "useConjurePreviewDevicePermissions.tsx";
import useConjurePublishRemixDefault from "useConjurePublishRemix.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const useConjureViewPlacementDefault = tmp(18942);
require = fn;
const isProjectOwner = fn(5373).isProjectOwner;
const Constants = fn(1071);
({ ChannelTypes: map1, Permissions: closure_14 } = Constants);
let items = ["app_channel", fn(5374).ConjureSupportedSurface.ACTIVITY, fn(5374).ConjureSupportedSurface.VOICE_CHANNEL];
const set = new Set(items);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  _require = id;
  importDefault = arg1;
  closure_16 = async function _save(arg0) {
    if (1 === tmp8) {
      if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        return { value, done: true };
      } else {
        if (!closure_130_5) {
          if (null == closure_130_9) {
            closure_130_6(true);
            c4 = 1;
            let tmp41 = closure_130_7;
            if (closure_130_7) {
              let changed = closure_130_8 !== closure_130_0.name;
              if (!changed) {
                changed = closure_130_2.changed;
              }
              tmp41 = changed;
            }
            if (tmp41) {
              const obj6 = {};
              const merged = Object.assign(closure_130_2.changes);
              obj6.name = closure_130_8;
              c5 = 3;
              c6 = 1;
              return { value: user(tmp3[23]).updateProjectSettings(closure_130_0.id, obj6), done: false };
            }
          }
        }
        c6 = 3;
        return { value: false, done: true };
      }
    } else if (2 === tmp8) {
      c4 = 0;
      closure_130_6(false);
      throw closure_3;
    } else if (3 === tmp8) {
      if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        closure_130_6(false);
        c6 = 3;
        return { value, done: true };
      }
    } else {
      if (4 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          closure_130_6(false);
          c6 = 3;
          return { value, done: true };
        } else if (value) {
          let tmp17 = publishing;
          if (publishing) {
            tmp17 = null != closure_130_12;
          }
          if (tmp17) {
            c5 = 5;
            c6 = 1;
            return {
              value: user(tmp3[23]).approveConjureBotPermissions(closure_130_0.id, closure_130_12),
              done: false,
            };
          }
        } else {
          const _Error = Error;
          const error = new Error("Saving who can make a copy failed");
          throw error;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        closure_130_6(false);
        c6 = 3;
        return { value, done: true };
      }
      c4 = 0;
      closure_130_6(false);
      c6 = 3;
      return { value: true, done: true };
    }
    await closure_130_3.save();
    closure_1 = tmp5;
    publishing = user.publishing;
    return "formatToPlainString";
  };
  const tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  const isConjureManagedCopy = require("useConjureManagedCopy").useIsConjureManagedCopy(id.id);
  let obj = require("useConjureManagedCopy");
  const tmp7 = useConjurePublishRemixDefault(id.id);
  closure_3 = tmp7;
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  items = [stateFromStores2];
  const items1 = [id.id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjurePublishStatusStore.getPublishStatus(user.id),
    items1,
  );
  const tmp9 = stateFromStores(saving.useState(id.name), 2);
  const tmp10 = stateFromStores(saving.useState(false), 2);
  saving = tmp10[0];
  closure_6 = tmp10[1];
  const obj2 = require("initialize");
  [tmp13, tmp14] = stateFromStores(saving.useState(false), 2);
  const tmp15 = result1(id);
  closure_7 = tmp15;
  const trimmed = str.trim();
  let result = null;
  if (tmp15) {
    result = tmp4(18941).conjureProjectNameError(trimmed);
    const tmp4Result = tmp4(18941);
  }
  UserStore = result;
  closure_10 = tmp18;
  const tmp12 = stateFromStores(saving.useState(false), 2);
  const items2 = [closure_10];
  const items3 = [id.id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjureProjectStore.getIntegrationStatus(user.id),
    items3,
  );
  const tmp4Result9 = require("initialize");
  result1 = require("conjureBotPermissions").conjurePendingBotPermissions(stateFromStores1);
  const tmp4Result10 = require("conjureBotPermissions");
  const items4 = [closure_7, closure_6, trimmed];
  const items5 = ["guild" === id.install_scope, arg1, result1, id];
  stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      let guild = null;
      if (closure_10) {
        guild = null;
        if (null != closure_1) {
          guild = GuildStore.getGuild(tmp2);
        }
      }
      result = null;
      if (null != guild) {
        result = null;
        if (null != result1) {
          result = null;
          if (PermissionStore.can(constants2.MANAGE_GUILD, guild)) {
            result = conjureAppInServer.conjureChangeableBotPermissions(closure_0, guild, tmp5);
          }
        }
      }
      return result;
    },
    items5,
  );
  const items6 = [stateFromStores2];
  const memo = obj3.useMemo(() => {
    if (null == stateFromStores2) {
      items = [];
    } else {
      items = conjureBotPermissions.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items6);
  const tmp22 = trimmed;
  const tmp4Result11 = require("initialize");
  const result2 = require("conjurePublishReview").conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const tmp26 = useConjureViewPlacementDefault(id, stateFromStores);
  closure_14 = tmp27;
  const items7 = [id, stateFromStores, result2, null != tmp26];
  const memo1 = obj3.useMemo(() => {
    result = conjurePublishReview.conjurePublishIncludes(closure_0, stateFromStores, result2);
    let found = result;
    if (closure_14) {
      found = result.filter((icon) => !set.has(icon.icon));
    }
    return found;
  }, items7);
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      let appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp26) {
    let length = memo1.filter((creates) => creates.creates).length;
  } else {
    if (appChannels == null) {
      appChannels = [];
    }
    length = tmp4(18930).conjureViewPlacementCreatedChannels(tmp26.draft, appChannels);
    const tmp4Result13 = tmp4(18930);
  }
  let tmp28 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp29 = null;
  if (tmp15) {
    tmp29 = null;
    if (tmp28) {
      tmp29 = arg1;
    }
  }
  closure_15 = tmp29;
  const tmp4Result12 = require("conjurePublishReview");
  const items8 = [closure_7, tmp22];
  const items9 = [tmp29];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items8,
    () => {
      let guild = null;
      if (null != closure_15) {
        guild = GuildStore.getGuild(tmp);
      }
      let canResult = null != guild;
      if (canResult) {
        canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
      }
      if (canResult) {
        const obj = ChannelPermissionsUtils;
        canResult = obj.canCreatePrivateChannel(
          constants.GUILD_APP,
          PermissionStore.can(constants2.VIEW_CHANNEL, guild),
          PermissionStore.can(constants2.CONNECT, guild),
        );
        const canResult1 = PermissionStore.can(constants2.VIEW_CHANNEL, guild);
      }
      return canResult;
    },
    items9,
  );
  const tmp4Result14 = require("initialize");
  const items10 = [closure_7];
  const items11 = [arg1];
  const stateFromStores4 = require("initialize").useStateFromStores(
    items10,
    () => {
      let guild = null;
      if (null != closure_1) {
        guild = GuildStore.getGuild(tmp);
      }
      return guild;
    },
    items11,
  );
  const tmp4Result15 = require("initialize");
  const items12 = [UserStore];
  const stateFromStores5 = require("initialize").useStateFromStores(items12, () => result.getCurrentUser());
  const obj4 = {
    projectId: id.id,
    reason: result2,
    personal: "user" === id.install_scope,
    editable: tmp15,
    managedCopy: isConjureManagedCopy,
    identity: tmp3,
    name: tmp9[0],
    setName: tmp9[1],
    nameError: result,
    includes: memo1,
    placement: tmp26,
    appChannelsPrivate: null,
    appChannelsPrivateDenied: null,
    devicePermissions: null,
    botPermissions: null,
    remix: null,
    destination: null,
    saving: null,
    save: null,
  };
  let tmp33 = null;
  if (stateFromStores3) {
    const obj5 = { isPrivate: tmp13, setPrivate: tmp14, shared: null };
    let tmp34 = null != tmp26;
    if (!tmp34) {
      tmp34 = length > 1;
    }
    obj5.shared = tmp34;
    tmp33 = obj5;
  }
  obj4.appChannelsPrivate = tmp33;
  if (tmp28) {
    tmp28 = !stateFromStores3;
  }
  obj4.appChannelsPrivateDenied = tmp28;
  obj4.devicePermissions = tmp6;
  obj4.botPermissions = memo;
  obj4.remix = tmp7;
  if ("user" === id.install_scope) {
    let tmp36 = null;
    if (null != stateFromStores5) {
      let obj6 = { type: "account", user: stateFromStores5 };
      tmp36 = obj6;
    }
    let tmp35 = tmp36;
  } else {
    tmp35 = null;
    if (null != stateFromStores4) {
      const obj7 = { type: "server", guild: stateFromStores4 };
      tmp35 = obj7;
    }
  }
  obj4.destination = tmp35;
  obj4.saving = saving;
  obj4.save = function save(arg0) {
    const self = this;
    const apply = closure_16.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  return obj4;
}
export function conjurePublishReviewRequest(arg0) {
  ({ appChannelsPrivate, placement } = arg0);
  let isPrivate;
  if (appChannelsPrivate != null) {
    isPrivate = appChannelsPrivate.isPrivate;
  }
  let wire;
  if (placement != null) {
    wire = placement.wire;
  }
  if (null != wire) {
    const obj2 = { viewMounts: placement.wire };
    let obj3 = obj2;
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  return { appChannelsPrivate: true === isPrivate };
}
