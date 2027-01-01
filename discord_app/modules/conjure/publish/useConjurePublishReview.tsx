// discord_app/modules/conjure/publish/useConjurePublishReview.tsx
import conjureBotPermissions from "conjureBotPermissions.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import ChannelPermissionsUtils from "../../channel_permissions/ChannelPermissionsUtils.tsx";
import useConjureAppIdentityDraftDefault from "../identity/useConjureAppIdentityDraft.tsx";
import conjurePublishReview from "conjurePublishReview.tsx";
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

const useConjureViewPlacementDefault = tmp(19704);
require = fn;
let isProjectOwner = fn(5552).isProjectOwner;
const Constants = fn(1071);
({ ChannelTypes: closure_14, Permissions: closure_15 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  _require = id;
  importDefault = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.placesViewsAsFirstPublish;
  if (flag === undefined) {
    flag = false;
  }
  saving = undefined;
  closure_7 = undefined;
  first1 = undefined;
  currentUser = undefined;
  c10 = undefined;
  isProjectOwner = undefined;
  let trimmed;
  c14 = undefined;
  closure_15 = undefined;
  let ref;
  setScreenshotCover = undefined;
  closure_19 = undefined;
  let result1;
  let stateFromStores2;
  let result2;
  closure_23 = undefined;
  closure_24 = undefined;
  closure_25 = async function _save(arg0) {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            closure_1 = tmp9;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            ({ publishing: closure_129_0, skipInvalidName } = user);
            if (skipInvalidName === undefined) {
              skipInvalidName = false;
            }
            closure_129_1 = skipInvalidName;
            closure_129_2 = undefined;
            closure_129_3 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else {
          if (1 === tmp9) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              if (!closure_130_6) {
                closure_129_2 = null == closure_130_14;
                closure_130_7(true);
                c4 = 1;
                let tmp46 = closure_130_12;
                if (closure_130_12) {
                  let changed = closure_129_2;
                  if (closure_129_2) {
                    changed = closure_130_13 !== closure_130_0.name;
                  }
                  if (!changed) {
                    changed = closure_130_2.changed;
                  }
                  tmp46 = changed;
                }
                if (tmp46) {
                  let id = closure_130_0.id;
                  const obj6 = {};
                  const merged = Object.assign(closure_130_2.changes);
                  if (closure_129_2) {
                    const obj7 = { name: closure_130_13 };
                    let obj9 = obj7;
                  } else {
                    obj9 = {};
                  }
                  const merged1 = Object.assign(obj9);
                  id = user(tmp4[24]).updateProjectSettings(id, obj6);
                  c5 = 3;
                  c6 = 1;
                  const obj8 = user(tmp4[24]);
                }
              }
              c6 = 3;
              return { value: false, done: true };
            }
          } else if (2 === tmp9) {
            c4 = 0;
            closure_130_7(false);
            throw closure_3;
          } else {
            if (3 === tmp9) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_130_7(false);
                c6 = 3;
                const obj10 = { value, done: true };
                return obj10;
              }
            } else {
              if (4 === tmp9) {
                c4 = 1;
              } else {
                if (5 === tmp9) {
                  if (arg0 === 1) {
                    c6 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 0;
                    closure_130_7(false);
                    c6 = 3;
                    const obj11 = { value, done: true };
                    return obj11;
                  } else if (value) {
                    let tmp18 = closure_129_0;
                    if (closure_129_0) {
                      tmp18 = null != closure_130_21;
                    }
                    if (tmp18) {
                      c5 = 7;
                      c6 = 1;
                      const obj12 = {
                        value: user(tmp4[24]).approveConjureBotPermissions(closure_130_0.id, closure_130_21),
                        done: false,
                      };
                      return obj12;
                    }
                  } else {
                    const _Error = Error;
                    const error = new Error("Saving who can make a copy failed");
                    throw error;
                  }
                } else if (6 === tmp9) {
                  if (arg0 === 1) {
                    c6 = 3;
                    throw value;
                  } else if (arg0 !== 2) {
                    c4 = 1;
                  }
                } else if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_7(false);
                  c6 = 3;
                  const obj = { value, done: true };
                  return obj;
                }
                c4 = 0;
                closure_130_7(false);
                c6 = 3;
                return { value: true, done: true };
              }
              c4 = 0;
              closure_130_7(false);
              c6 = 3;
              const obj13 = { value, done: true };
              return obj13;
            }
            closure_130_4.save();
            c5 = 5;
            c6 = 1;
          }
          let loaded = closure_129_0;
          if (closure_129_0) {
            loaded = !closure_130_3;
          }
          if (loaded) {
            loaded = closure_130_2.loaded;
          }
          if (loaded) {
            loaded = !closure_130_8;
          }
          if (loaded) {
            loaded = closure_130_10;
          }
          if (loaded) {
            loaded = null == closure_130_2.coverURL;
          }
          if (loaded) {
            let coverCleared;
            if (closure_130_5 != null) {
              coverCleared = closure_130_5.coverCleared;
            }
            loaded = true !== coverCleared;
          }
          closure_129_3 = loaded;
          if (closure_130_12) {
            if (closure_130_2.coverClearedByUser) {
              if (null !== closure_130_2.changes.cover_image) {
                c4 = 2;
                c5 = 6;
                c6 = 1;
                const obj14 = { value: closure_1(tmp4[25])(closure_130_0.id, true), done: false };
                return obj14;
              }
            }
          }
        }
      } catch (tmp94) {
        closure_3 = tmp94;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp94;
        } else if (tmp2 === tmp96) {
          c5 = tmp;
        } else {
          c5 = tmp6;
        }
      }
    }
  };
  const tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  const isConjureManagedCopy = require("useConjureManagedCopy").useIsConjureManagedCopy(id.id);
  let obj2 = require("useConjureManagedCopy");
  const tmp7 = useConjurePublishRemixDefault(id.id);
  _slicedToArray = tmp7;
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  items = [trimmed];
  const items1 = [id.id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjurePublishStatusStore.getPublishStatus(user.id),
    items1,
  );
  const tmp9 = _slicedToArray(stateFromStores.useState(id.name), 2);
  [saving, closure_7] = stateFromStores.useState(false);
  [first1, currentUser] = stateFromStores.useState(false);
  let obj3 = require("initialize");
  [c10, c11] = stateFromStores.useState(false);
  const tmp14 = _slicedToArray(stateFromStores.useState(false), 2);
  [tmp16, tmp17] = stateFromStores.useState(false);
  let tmp18 = isProjectOwner(id);
  closure_12 = tmp18;
  trimmed = str.trim();
  let result = null;
  if (tmp18) {
    result = tmp4(11150).conjureProjectNameError(trimmed);
    const tmp4Result = tmp4(11150);
  }
  c14 = result;
  closure_15 = tmp21;
  const tmp15 = _slicedToArray(stateFromStores.useState(false), 2);
  const items2 = [c10];
  const items3 = [id.id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjureProjectStore.getIntegrationStatus(user.id),
    items3,
  );
  obj4.useRef(null);
  ref = obj4.useRef(tmp3.coverTouched);
  ({ coverTouched: tmp23.current, setScreenshotCover } = tmp3);
  let preview_cover_image;
  if (stateFromStores1 != null) {
    preview_cover_image = stateFromStores1.preview_cover_image;
  }
  let tmp25 = null != preview_cover_image;
  if (!tmp25) {
    let preview_cover_image1;
    if (stateFromStores1 != null) {
      preview_cover_image1 = stateFromStores1.preview_cover_image;
    }
    let tmp27 = undefined === preview_cover_image1;
    if (tmp27) {
      let cover_image;
      if (stateFromStores1 != null) {
        cover_image = stateFromStores1.cover_image;
      }
      tmp27 = null != cover_image;
    }
    tmp25 = tmp27;
  }
  let tmp30 = tmp18;
  if (tmp18) {
    tmp30 = !isConjureManagedCopy;
  }
  if (tmp30) {
    tmp30 = tmp29;
  }
  if (tmp30) {
    let coverCleared;
    if (stateFromStores != null) {
      coverCleared = stateFromStores.coverCleared;
    }
    tmp30 = true !== coverCleared;
  }
  if (tmp30) {
    tmp30 = null == tmp3.coverURL;
  }
  if (tmp30) {
    tmp30 = !tmp25;
  }
  if (tmp30) {
    tmp30 = !tmp3.coverTouched;
  }
  closure_19 = tmp30;
  const items4 = [id.id, setScreenshotCover, tmp30];
  const effect = obj4.useEffect(() => {
    closure_1 = async function _loadAutoCover() {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp4;
              const id = tmp8;
              closure_128_0 = undefined;
              c3 = 2;
              c4 = 3;
              c5 = 1;
              const obj4 = { value: closure_2_1(closure_2_2[17])(id.id, { skipClientCapture: true }), done: false };
              return obj4;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            if (!closure_129_0.cancelled) {
              currentUser(false);
            }
            throw closure_2;
          } else {
            if (2 === tmp8) {
              c3 = 1;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (!closure_129_0.cancelled) {
                currentUser(false);
              }
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_128_0 = value;
              if (closure_129_0.cancelled) {
                c3 = 0;
                if (!closure_129_0.cancelled) {
                  currentUser(false);
                }
                c5 = 3;
                return { value: "JSON", done: null };
              } else {
                if (null == closure_128_0) {
                  _undefined(true);
                } else if (!ref.current) {
                  setScreenshotCover(closure_128_0);
                }
                c3 = 1;
              }
            }
            c3 = 0;
            if (!closure_129_0.cancelled) {
              currentUser(false);
            }
            c5 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp46) {
          closure_2 = tmp46;
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp46;
          } else if (tmp2 === tmp48) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    };
    if (closure_19) {
      if (ref.current !== user.id) {
        tmp.current = user.id;
        user = { cancelled: false };
        currentUser(true);
        _undefined(false);
        (function loadAutoCover() {
          const self = this;
          const apply = closure_1.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        return () => {
          closure_0.cancelled = true;
          closure_9(false);
        };
      }
    }
  }, items4);
  tmp29 = tmp3.loaded || null != stateFromStores1;
  const tmp4Result10 = require("initialize");
  result1 = require("conjureBotPermissions").conjurePendingBotPermissions(stateFromStores1);
  const tmp4Result11 = require("conjureBotPermissions");
  const items5 = [closure_7, saving, first1];
  const items6 = ["guild" === id.install_scope, arg1, result1, id];
  stateFromStores2 = require("initialize").useStateFromStores(
    items5,
    () => {
      let guild = null;
      if (closure_15) {
        guild = null;
        if (null != closure_1) {
          guild = GuildStore.getGuild(tmp2);
        }
      }
      let result = null;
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
    items6,
  );
  const items7 = [stateFromStores2];
  const memo = obj4.useMemo(() => {
    if (null == stateFromStores2) {
      items = [];
    } else {
      items = conjureBotPermissions.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items7);
  const tmp35 = first1;
  const tmp4Result12 = require("initialize");
  result2 = require("conjurePublishReview").conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const tmp4Result13 = require("conjurePublishReview");
  const items8 = [closure_12];
  const items9 = [id.id];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items8,
    () => ConjurePendingViewPlacementStore.getPending(user.id),
    items9,
  );
  const tmp40 = useConjureViewPlacementDefault(id, stateFromStores, stateFromStores3, { asFirstPublish: flag });
  closure_23 = tmp41;
  const items10 = [id, stateFromStores, result2, null != tmp40];
  const memo1 = obj4.useMemo(() => {
    const result = conjurePublishReview.conjurePublishIncludes(closure_0, stateFromStores, result2);
    result1 = result;
    if (closure_23) {
      result1 = conjurePublishReview.conjureIncludesBesideViews(result);
      const tmpResult = conjurePublishReview;
    }
    return result1;
  }, items10);
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      let appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp40) {
    let length = memo1.filter((creates) => creates.creates).length;
  } else {
    if (appChannels == null) {
      appChannels = [];
    }
    length = tmp4(11161).conjureViewPlacementCreatedChannels(tmp40.draft, appChannels);
    const tmp4Result15 = tmp4(11161);
  }
  let tmp42 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp43 = null;
  if (tmp18) {
    tmp43 = null;
    if (tmp42) {
      tmp43 = arg1;
    }
  }
  closure_24 = tmp43;
  let obj5 = { asFirstPublish: flag };
  const tmp4Result14 = require("initialize");
  const items11 = [closure_7, tmp35];
  const items12 = [tmp43];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items11,
    () => {
      let guild = null;
      if (null != closure_24) {
        guild = GuildStore.getGuild(tmp);
      }
      let canResult = null != guild;
      if (canResult) {
        canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
      }
      const obj = { canNameAppChannels: canResult, canCreatePrivate: null };
      if (canResult) {
        const obj2 = ChannelPermissionsUtils;
        canResult = obj2.canCreatePrivateChannel(
          constants.GUILD_APP,
          PermissionStore.can(constants2.VIEW_CHANNEL, guild),
          PermissionStore.can(constants2.CONNECT, guild),
        );
        const canResult1 = PermissionStore.can(constants2.VIEW_CHANNEL, guild);
      }
      obj.canCreatePrivate = canResult;
      return obj;
    },
    items12,
  );
  ({ canCreatePrivate, canNameAppChannels } = stateFromStoresObject);
  const tmp4Result16 = require("initialize");
  const items13 = [closure_7];
  const items14 = [arg1];
  const stateFromStores4 = require("initialize").useStateFromStores(
    items13,
    () => {
      let guild = null;
      if (null != closure_1) {
        guild = GuildStore.getGuild(tmp);
      }
      return guild;
    },
    items14,
  );
  const tmp4Result17 = require("initialize");
  const items15 = [currentUser];
  const stateFromStores5 = require("initialize").useStateFromStores(items15, () => currentUser.getCurrentUser());
  let obj6 = {
    projectId: id.id,
    reason: result2,
    placesViewsAsFirstPublish: flag,
    personal: "user" === id.install_scope,
    editable: tmp18,
    managedCopy: isConjureManagedCopy,
    identity: tmp3,
    autoCoverLoading: first1,
    name: tmp9[0],
    setName: tmp9[1],
    nameError: result,
    includes: memo1,
    placement: tmp40,
    appChannelsPrivate: null,
    placedChannelsPrivate: null,
    canNameAppChannels: null,
    appChannelsPrivateDenied: null,
    devicePermissions: null,
    botPermissions: null,
    remix: null,
    destination: null,
    saving: null,
    save: null,
  };
  let tmp47 = null;
  if (canCreatePrivate) {
    tmp47 = null;
    if (null == tmp40) {
      let obj7 = { isPrivate: tmp16, setPrivate: tmp17, shared: length > 1 };
      tmp47 = obj7;
    }
  }
  obj6.appChannelsPrivate = tmp47;
  let tmp48 = null;
  if (canCreatePrivate) {
    tmp48 = null;
    if (null != tmp40) {
      tmp48 = null;
      if (tmp40.createdAppChannels.length > 0) {
        ({ createdAppChannels: obj18.channels, setAppChannelPrivate: obj18.setPrivate } = tmp40);
        tmp48 = { channels: null, setPrivate: null };
        let obj8 = { channels: null, setPrivate: null };
      }
    }
  }
  obj6.placedChannelsPrivate = tmp48;
  obj6.canNameAppChannels = canNameAppChannels;
  if (tmp42) {
    tmp42 = !canCreatePrivate;
  }
  obj6.appChannelsPrivateDenied = tmp42;
  obj6.devicePermissions = tmp6;
  obj6.botPermissions = memo;
  obj6.remix = tmp7;
  if ("user" === id.install_scope) {
    let tmp50 = null;
    if (null != stateFromStores5) {
      let obj9 = { type: "account", user: stateFromStores5 };
      tmp50 = obj9;
    }
    let tmp49 = tmp50;
  } else {
    tmp49 = null;
    if (null != stateFromStores4) {
      let obj10 = { type: "server", guild: stateFromStores4 };
      tmp49 = obj10;
    }
  }
  obj6.destination = tmp49;
  obj6.saving = saving;
  obj6.save = function save(arg0) {
    const self = this;
    const apply = closure_25.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  return obj6;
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
