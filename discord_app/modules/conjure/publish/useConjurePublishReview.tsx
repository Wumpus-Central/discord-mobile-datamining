// discord_app/modules/conjure/publish/useConjurePublishReview.tsx
import conjureBotPermissions from "conjureBotPermissions.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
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
import ConjurePendingViewPlacementStore from "../views/ConjurePendingViewPlacementStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const useConjureViewPlacementDefault = tmp(19064);
require = fn;
const isProjectOwner = fn(5425).isProjectOwner;
const Constants = fn(1071);
({ ChannelTypes: closure_14, Permissions: closure_15 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  _require = id;
  importDefault = arg1;
  closure_16 = async function _save(arg0) {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp7;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            ({ publishing: closure_129_0, skipInvalidName } = user);
            if (skipInvalidName === undefined) {
              skipInvalidName = false;
            }
            closure_129_1 = skipInvalidName;
            closure_129_2 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp7) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              if (!closure_130_5) {
                closure_129_2 = null == closure_130_9;
                closure_130_6(true);
                c4 = 1;
                let tmp41 = closure_130_7;
                if (closure_130_7) {
                  let changed = closure_129_2;
                  if (closure_129_2) {
                    changed = closure_130_8 !== closure_130_0.name;
                  }
                  if (!changed) {
                    changed = closure_130_2.changed;
                  }
                  tmp41 = changed;
                }
                if (tmp41) {
                  let id = closure_130_0.id;
                  const obj6 = {};
                  const merged = Object.assign(closure_130_2.changes);
                  if (closure_129_2) {
                    const obj8 = { name: closure_130_8 };
                    let obj9 = obj8;
                  } else {
                    obj9 = {};
                  }
                  const merged1 = Object.assign(obj9);
                  id = user(tmp3[23]).updateProjectSettings(id, obj6);
                  c5 = 4;
                  c6 = 1;
                  const obj7 = user(tmp3[23]);
                }
              }
              c6 = 3;
              return { value: false, done: true };
            }
          } else if (2 === tmp7) {
            c4 = 0;
            closure_130_6(false);
            throw closure_3;
          } else {
            if (3 === tmp7) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_130_6(false);
                c6 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else if (value) {
                let tmp13 = closure_129_0;
                if (closure_129_0) {
                  tmp13 = null != closure_130_12;
                }
                if (tmp13) {
                  c5 = 5;
                  c6 = 1;
                  const obj11 = {
                    value: user(tmp3[23]).approveConjureBotPermissions(closure_130_0.id, closure_130_12),
                    done: false,
                  };
                  return obj11;
                }
              } else {
                const _Error = Error;
                const error = new Error("Saving who can make a copy failed");
                throw error;
              }
            } else if (4 === tmp7) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_130_6(false);
                c6 = 3;
                const obj12 = { value, done: true };
                return obj12;
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_130_6(false);
              c6 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c4 = 0;
            closure_130_6(false);
            c6 = 3;
            return { value: true, done: true };
          }
          c5 = 3;
          c6 = 1;
          const obj13 = { value: closure_130_3.save(), done: false };
          return obj13;
        }
      } catch (tmp64) {
        closure_3 = tmp64;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp64;
        } else {
          c5 = tmp;
        }
      }
    }
  };
  const tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  const isConjureManagedCopy = require("useConjureManagedCopy").useIsConjureManagedCopy(id.id);
  let obj = require("useConjureManagedCopy");
  const tmp7 = useConjurePublishRemixDefault(id.id);
  closure_3 = tmp7;
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  items = [result2];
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
  let obj2 = require("initialize");
  [tmp13, tmp14] = stateFromStores(saving.useState(false), 2);
  const tmp15 = result1(id);
  closure_7 = tmp15;
  const trimmed = str.trim();
  let result = null;
  if (tmp15) {
    result = tmp4(19063).conjureProjectNameError(trimmed);
    const tmp4Result = tmp4(19063);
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
  const tmp4Result10 = require("initialize");
  result1 = require("conjureBotPermissions").conjurePendingBotPermissions(stateFromStores1);
  const tmp4Result11 = require("conjureBotPermissions");
  const items4 = [closure_7, closure_6, trimmed];
  const items5 = ["guild" === id.install_scope, arg1, result1, id];
  const stateFromStores2 = require("initialize").useStateFromStores(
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
  const tmp4Result12 = require("initialize");
  result2 = require("conjurePublishReview").conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const tmp4Result13 = require("conjurePublishReview");
  const items7 = [stateFromStores2];
  const items8 = [id.id];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items7,
    () => ConjurePendingViewPlacementStore.getPending(user.id),
    items8,
  );
  const tmp27 = useConjureViewPlacementDefault(id, stateFromStores, stateFromStores3);
  closure_14 = tmp28;
  const items9 = [id, stateFromStores, result2, null != tmp27];
  const memo1 = obj3.useMemo(() => {
    result = conjurePublishReview.conjurePublishIncludes(closure_0, stateFromStores, result2);
    result1 = result;
    if (closure_14) {
      result1 = conjurePublishReview.conjureIncludesBesideViews(result);
      const tmpResult = conjurePublishReview;
    }
    return result1;
  }, items9);
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      let appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp27) {
    let length = memo1.filter((creates) => creates.creates).length;
  } else {
    if (appChannels == null) {
      appChannels = [];
    }
    length = tmp4(19052).conjureViewPlacementCreatedChannels(tmp27.draft, appChannels);
    const tmp4Result15 = tmp4(19052);
  }
  let tmp29 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp30 = null;
  if (tmp15) {
    tmp30 = null;
    if (tmp29) {
      tmp30 = arg1;
    }
  }
  closure_15 = tmp30;
  const tmp4Result14 = require("initialize");
  const items10 = [closure_7, tmp22];
  const items11 = [tmp30];
  const stateFromStores4 = require("initialize").useStateFromStores(
    items10,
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
    items11,
  );
  const tmp4Result16 = require("initialize");
  const items12 = [closure_7];
  const items13 = [arg1];
  const stateFromStores5 = require("initialize").useStateFromStores(
    items12,
    () => {
      let guild = null;
      if (null != closure_1) {
        guild = GuildStore.getGuild(tmp);
      }
      return guild;
    },
    items13,
  );
  const tmp4Result17 = require("initialize");
  const items14 = [UserStore];
  const stateFromStores6 = require("initialize").useStateFromStores(items14, () => result.getCurrentUser());
  let obj4 = {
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
    placement: tmp27,
    appChannelsPrivate: null,
    placedChannelsPrivate: null,
    appChannelsPrivateDenied: null,
    devicePermissions: null,
    botPermissions: null,
    remix: null,
    destination: null,
    saving: null,
    save: null,
  };
  let tmp34 = null;
  if (stateFromStores4) {
    tmp34 = null;
    if (null == tmp27) {
      let obj5 = { isPrivate: tmp13, setPrivate: tmp14, shared: length > 1 };
      tmp34 = obj5;
    }
  }
  obj4.appChannelsPrivate = tmp34;
  let tmp35 = null;
  if (stateFromStores4) {
    tmp35 = null;
    if (null != tmp27) {
      tmp35 = null;
      if (tmp27.createdAppChannels.length > 0) {
        ({ createdAppChannels: obj16.channels, setAppChannelPrivate: obj16.setPrivate } = tmp27);
        tmp35 = { channels: null, setPrivate: null };
        let obj6 = { channels: null, setPrivate: null };
      }
    }
  }
  obj4.placedChannelsPrivate = tmp35;
  if (tmp29) {
    tmp29 = !stateFromStores4;
  }
  obj4.appChannelsPrivateDenied = tmp29;
  obj4.devicePermissions = tmp6;
  obj4.botPermissions = memo;
  obj4.remix = tmp7;
  if ("user" === id.install_scope) {
    let tmp37 = null;
    if (null != stateFromStores6) {
      let obj7 = { type: "account", user: stateFromStores6 };
      tmp37 = obj7;
    }
    let tmp36 = tmp37;
  } else {
    tmp36 = null;
    if (null != stateFromStores5) {
      let obj8 = { type: "server", guild: stateFromStores5 };
      tmp36 = obj8;
    }
  }
  obj4.destination = tmp36;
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
  let wire;
  if (placement != null) {
    wire = placement.wire;
  }
  if (wire == null) {
    wire = null;
  }
  let flag;
  if (wire != null) {
    const app_channels = wire.app_channels;
    flag = app_channels.some((item) => item.private);
  }
  if (flag == null) {
    flag = false;
  }
  let isPrivate;
  if (appChannelsPrivate != null) {
    isPrivate = appChannelsPrivate.isPrivate;
  }
  if (!isPrivate) {
    isPrivate = flag;
  }
  if (null != wire) {
    const obj2 = { viewMounts: wire };
    let obj3 = obj2;
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  return { appChannelsPrivate: isPrivate };
}
