// discord_app/stores/ChannelStore.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import SnowflakeUtilsDefault from "../utils/SnowflakeUtils.tsx";
import applyDefault from "../../_runtime/00012_apply.js";
import initializeDefault from "../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import PseudoGuildLookup from "../modules/pseudo_guilds/PseudoGuildLookup.tsx";
import DatabaseDaosDefault from "../modules/app_database/DatabaseDaos.tsx";
import ChannelReaderDefault from "../modules/app_database/modules/channels/ChannelReader.tsx";
import deserializeChannels from "../modules/cache/deserializeChannels.tsx";
import isChangelogUserDefault from "../modules/changelog/utils/isChangelogUser.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import BasicChannelCacheStore from "../modules/app_database/stores/BasicChannelCacheStore.tsx";
import AuthenticationStore from "AuthenticationStore.tsx";
import GuildStore from "GuildStore.tsx";
import UserStore from "UserStore.tsx";

const deserializeChannelsDefault = deserializeChannels;

require = fn;
function ensureGuildLoaded(guild_id, Full, getBasicChannel) {
  _require = guild_id;
  if (null != guild_id) {
    if ("null" !== guild_id) {
      if (!set.has(guild_id)) {
        if (Full !== closure_35.Basic) {
          const databaseResult = DatabaseDaosDefault.database();
          importDefault = databaseResult;
          if (null != databaseResult) {
            const _HermesInternal4 = HermesInternal;
            closure_17.verbose("hydrating guild (guild: " + guild_id + ", trace: " + getBasicChannel + ")");
            const _HermesInternal5 = HermesInternal;
            const result = require("TryLoad").tryLoadOrResetCacheGateway(
              "ensureGuildLoaded(" + guild_id + ")",
              () => ChannelReaderDefault.getSync(databaseResult, closure_0),
              "ensureGuildLoaded",
            );
            if (null == result) {
              set.add(guild_id);
              BasicChannelCacheStore.restored(guild_id);
              const _HermesInternal3 = HermesInternal;
              closure_17.log(
                "load returned null; early returning (guild: " + guild_id + ", database: " + databaseResult + ")",
              );
            } else {
              [arr, tmp41] = result;
              tmp4(5200)(arr);
              if (Full !== tmp2.Basic) {
                closure_34 = closure_34 + 1;
              }
              set.add(guild_id);
              BasicChannelCacheStore.restored(guild_id);
              const tmp40 = _slicedToArray(result, 2);
              const _HermesInternal = HermesInternal;
              tmp4(10).mark("\u2757", "loaded guild channels (guild: " + guild_id + ")", tmp41);
              for (const item10037 of arr) {
                let _Object = Object;
                if (!Object.hasOwn(closure_19, item10037.id)) {
                  let tmp20 = setGuildChannel(closure_11(item10037));
                }
                continue;
              }
              const _HermesInternal2 = HermesInternal;
              closure_17.verbose(
                "hydration complete (guild: " +
                  guild_id +
                  ", channels: " +
                  arr.length +
                  ", guilds_loaded: " +
                  closure_34 +
                  ")",
              );
              const tmp4Result = tmp4(10);
            }
            const obj4 = require("TryLoad");
          }
        }
      }
    }
  }
}
function deleteGuildChannels(id) {
  closure_17.fileOnly("Deleting guild channels for " + id);
  if (null != dependencyMap3[id]) {
    const keys = SnowflakeUtilsDefault.keys(dependencyMap3[id]);
    for (const item10024 of keys) {
      delete tmp4[tmp5];
      continue;
    }
    delete tmp3[tmp2];
  }
  if (null != dependencyMap6[id]) {
    delete tmp[tmp2];
  }
}
function getBasicChannel(arg0) {
  const Basic = closure_35.Basic;
  if (!Object.hasOwn(dependencyMap2, arg0)) {
    const _Object = Object;
    if (!Object.hasOwn(dependencyMap4, arg0)) {
      const _Object2 = Object;
      if (!Object.hasOwn(dependencyMap5, arg0)) {
        const _Object3 = Object;
        if (!Object.hasOwn(dependencyMap9, arg0)) {
          if (Basic === closure_35.Full) {
            const basicChannel = BasicChannelCacheStore.getBasicChannel(arg0);
            let guild_id;
            if (basicChannel != null) {
              guild_id = basicChannel.guild_id;
            }
            if (null != guild_id) {
              ensureGuildLoaded(basicChannel.guild_id, Basic, "getBasicChannel");
            }
          }
        }
      }
    }
  }
  let basicChannel1 = dependencyMap2[arg0];
  if (basicChannel1 == null) {
    basicChannel1 = dependencyMap4[arg0];
  }
  if (basicChannel1 == null) {
    basicChannel1 = dependencyMap5[arg0];
  }
  if (basicChannel1 == null) {
    basicChannel1 = dependencyMap9[arg0];
  }
  if (basicChannel1 == null) {
    basicChannel1 = BasicChannelCacheStore.getBasicChannel(arg0);
  }
  return basicChannel1;
}
function getChannel(arg0) {
  const Full = closure_35.Full;
  if (!Object.hasOwn(dependencyMap2, arg0)) {
    const _Object = Object;
    if (!Object.hasOwn(dependencyMap4, arg0)) {
      const _Object2 = Object;
      if (!Object.hasOwn(dependencyMap5, arg0)) {
        const _Object3 = Object;
        if (!Object.hasOwn(dependencyMap9, arg0)) {
          if (Full === closure_35.Full) {
            const basicChannel = BasicChannelCacheStore.getBasicChannel(arg0);
            let guild_id;
            if (basicChannel != null) {
              guild_id = basicChannel.guild_id;
            }
            if (null != guild_id) {
              ensureGuildLoaded(basicChannel.guild_id, Full, "getChannel");
            }
          }
        }
      }
    }
  }
  let tmp11 = dependencyMap2[arg0];
  if (tmp11 == null) {
    tmp11 = dependencyMap4[arg0];
  }
  if (tmp11 == null) {
    tmp11 = dependencyMap5[arg0];
  }
  if (tmp11 == null) {
    tmp11 = dependencyMap9[arg0];
  }
  if (tmp11 == null) {
    tmp11 = closure_32[arg0];
  }
  return tmp11;
}
function setChannel(isPrivate) {
  if (isPrivate.isPrivate()) {
    if (isPrivate.hasFlag(ChannelFlags.UNLISTED)) {
      closure_32[isPrivate.id] = isPrivate;
    } else {
      delete tmp2[tmp];
      const recipients = isPrivate.recipients;
      if (null == recipients.find((item) => isChangelogUserDefault(item))) {
        closure_21[isPrivate.id] = isPrivate;
        if (isPrivate.type === ChannelTypes.DM) {
          closure_25[isPrivate.getRecipientId()] = isPrivate.id;
        }
        closure_26 = closure_26 + 1;
      }
    }
  } else if (isPrivate.isThread()) {
    let isNSFWResult;
    ({ id: id2, merge } = isPrivate);
    if (dependencyMap2[isPrivate.parent_id] != null) {
      isNSFWResult = obj3.isNSFW();
    }
    const obj2 = { nsfw: true === isNSFWResult, parentChannelThreadType: null };
    let type;
    if (dependencyMap2[isPrivate.parent_id] != null) {
      type = obj3.type;
    }
    obj2.parentChannelThreadType = type;
    closure_23[id2] = merge(obj2);
    if (isPrivate.isScheduledForDeletion()) {
      const obj4 = { type: "THREAD_DELETE", channel: isPrivate };
      DispatcherDefault.dispatch(obj4);
    }
  } else if (set.has(isPrivate.type)) {
    ({ id, guild_id } = isPrivate);
    dependencyMap2[id] = isPrivate;
    let obj = dependencyMap3[guild_id];
    if (obj == null) {
      obj = {};
    }
    dependencyMap3[guild_id] = obj;
    dependencyMap3[guild_id][id] = isPrivate;
    let num = dependencyMap8[guild_id];
    if (num == null) {
      num = 0;
    }
    dependencyMap8[guild_id] = num + 1;
    if (null != isPrivate.linkedLobby) {
      let obj6 = dependencyMap6[guild_id];
      if (obj6 == null) {
        obj6 = {};
      }
      dependencyMap6[guild_id] = obj6;
      dependencyMap6[guild_id][id] = isPrivate;
    } else if (dependencyMap6[guild_id] != null) {
      delete tmp[tmp2];
    }
  }
}
function setPrivateChannel(recipients) {
  recipients = recipients.recipients;
  if (null != recipients.find((item) => isChangelogUserDefault(item))) {
    return false;
  } else {
    closure_21[recipients.id] = recipients;
    if (recipients.type === ChannelTypes.DM) {
      closure_25[recipients.getRecipientId()] = recipients.id;
    }
    closure_26 = closure_26 + 1;
  }
}
function setThread(isScheduledForDeletion) {
  let isNSFWResult;
  ({ id, merge } = isScheduledForDeletion);
  if (dependencyMap2[isScheduledForDeletion.parent_id] != null) {
    isNSFWResult = obj.isNSFW();
  }
  const obj2 = { nsfw: true === isNSFWResult, parentChannelThreadType: null };
  let type;
  if (dependencyMap2[isScheduledForDeletion.parent_id] != null) {
    type = obj.type;
  }
  obj2.parentChannelThreadType = type;
  closure_23[id] = merge(obj2);
  if (isScheduledForDeletion.isScheduledForDeletion()) {
    const obj4 = { type: "THREAD_DELETE", channel: isScheduledForDeletion };
    DispatcherDefault.dispatch(obj4);
  }
}
function setGuildChannel(item10028) {
  ({ id, guild_id } = item10028);
  closure_19[id] = item10028;
  let obj = dependencyMap3[guild_id];
  if (obj == null) {
    obj = {};
  }
  dependencyMap3[guild_id] = obj;
  dependencyMap3[guild_id][id] = item10028;
  let num = dependencyMap8[guild_id];
  if (num == null) {
    num = 0;
  }
  dependencyMap8[guild_id] = num + 1;
  if (null != item10028.linkedLobby) {
    let obj2 = dependencyMap6[guild_id];
    if (obj2 == null) {
      obj2 = {};
    }
    dependencyMap6[guild_id] = obj2;
    dependencyMap6[guild_id][id] = item10028;
  } else if (dependencyMap6[guild_id] != null) {
    delete tmp2[tmp];
  }
}
function handleOneGuildCreate(arg0) {
  ({ id, channels, threads } = arg0);
  const op = channels.op;
  if ("full_sync" === op) {
    const _HermesInternal = HermesInternal;
    closure_17.fileOnly("ConnectionOpen contained full channels for " + id + " #:" + channels.items.length);
    deleteGuildChannels(id);
    set.add(id);
    BasicChannelCacheStore.restored(id);
    items = channels.items;
    for (const item10058 of items) {
      let tmp25 = setGuildChannel(item10058);
      continue;
    }
  } else if ("update" === op) {
    if (tmp) {
      BasicChannelCacheStore.invalidate(id);
    }
    const deletes = channels.deletes;
    for (const item10017 of deletes) {
      let tmp8 = deleteChannel(dependencyMap2[item10017]);
      continue;
    }
    const writes = channels.writes;
    for (const item10028 of writes) {
      let tmp12 = setGuildChannel(item10028);
      continue;
    }
    tmp = channels.writes.length > 0 || channels.deletes.length > 0;
  }
  if (null != threads) {
    const tmp27 = threads[Symbol.iterator]();
    while (tmp27 !== undefined) {
      let tmp32 = setThread(tmp29);
      continue;
    }
  }
}
function handleThreadCreateOrUpdate(channel) {
  if (set3.has(channel.channel.type)) {
    const obj = getChannel(channel.channel.id);
    if (null == obj) {
      let channel2 = channel.channel;
    } else {
      const obj2 = {};
      channel = channel.channel;
      const merged = Object.assign(channel.toJS());
      let bitrate = channel.channel.bitrate;
      if (bitrate == null) {
        bitrate = obj.bitrate;
      }
      obj2.bitrate = bitrate;
      channel2 = obj.merge(obj2);
    }
    setChannel(channel2);
  } else {
    return false;
  }
}
function handleLoadArchivedThreadsSuccess(threads) {
  threads = threads.threads;
  const item = threads.forEach((type) => {
    if (set.has(type.type)) {
      setChannel(closure_1_6(type));
    }
  });
}
function deleteChannel(guild_id) {
  if (null != guild_id) {
    guild_id = guild_id.guild_id;
    if (guild_id.id in closure_21) {
      const id = guild_id.id;
      delete tmp3[tmp];
    }
    if (guild_id.id in closure_19) {
      const id2 = guild_id.id;
      delete tmp3[tmp];
    }
    if (guild_id.id in closure_23) {
      const id3 = guild_id.id;
      delete tmp3[tmp];
    }
    if (null != guild_id) {
      let tmp10 = null != dependencyMap3[guild_id];
      if (tmp10) {
        tmp10 = guild_id.id in dependencyMap3[guild_id];
      }
      if (tmp10) {
        const id4 = guild_id.id;
        delete tmp3[tmp];
      }
      let tmp15 = null != dependencyMap6[guild_id];
      if (tmp15) {
        tmp15 = guild_id.id in dependencyMap6[guild_id];
      }
      if (tmp15) {
        const id5 = guild_id.id;
        delete tmp2[tmp];
      }
    }
    if (null != guild_id.guild_id) {
      if (!set2.has(guild_id.type)) {
        let num = dependencyMap8[guild_id.guild_id];
        if (num == null) {
          num = 0;
        }
        dependencyMap8[guild_id.guild_id] = num + 1;
      }
    }
    if (metroImportDefault(guild_id.type)) {
      closure_26 = closure_26 + 1;
    }
  }
}
function handleDeleteChannel(channel) {
  channel = channel.channel;
  let obj = dependencyMap2[channel.id];
  if (obj == null) {
    obj = dependencyMap4[channel.id];
  }
  if (obj == null) {
    obj = dependencyMap5[channel.id];
  }
  if (null == obj) {
    return false;
  } else {
    deleteChannel(obj);
    if (!("basicPermissions" in obj)) {
      if (obj.type === ChannelTypes.DM) {
        if (dependencyMap7[obj.getRecipientId(obj)] === obj.id) {
          delete tmp[tmp2];
        }
      }
    }
  }
}
function handleLoadMessages(arg0) {
  const iter = arg0.messages[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let hasItem = null != nextResult.thread;
    if (hasItem) {
      hasItem = !(tmp2.thread.id in closure_23);
    }
    if (hasItem) {
      hasItem = set3.has(tmp2.thread.type);
    }
    if (hasItem) {
      let tmp11 = setThread(timestampProducer(tmp2.thread));
    }
    continue;
  }
}
function handleSearchMessagesSuccess(data) {
  data = data.data;
  let item = data.forEach((item) => {
    ({ messages, threads, channels } = item);
    item = messages.forEach((arr) => {
      const item = arr.forEach((thread) => {
        closure_1_46(thread.thread);
      });
    });
    const item1 = threads.forEach(addThreadIfMissing);
    const item2 = channels.forEach((id) => {
      const obj = closure_1_6(id);
      if (!obj.isPrivate()) {
        if (!tmp) {
          closure_1_40(obj);
        }
      } else {
        closure_1_32[obj.id] = obj;
      }
      tmp = null != closure_1_39(id.id);
    });
  });
}
function addThreadIfMissing(id) {
  let hasItem = null != id;
  if (hasItem) {
    hasItem = !(id.id in closure_23);
  }
  if (hasItem) {
    hasItem = set3.has(id.type);
  }
  if (hasItem) {
    const obj = timestampProducer(id);
    let isNSFWResult;
    ({ id, merge } = obj);
    if (dependencyMap2[obj.parent_id] != null) {
      isNSFWResult = obj2.isNSFW();
    }
    const obj3 = { nsfw: true === isNSFWResult, parentChannelThreadType: null };
    let type;
    if (dependencyMap2[obj.parent_id] != null) {
      type = obj2.type;
    }
    obj3.parentChannelThreadType = type;
    closure_23[id] = merge(obj3);
    if (obj.isScheduledForDeletion()) {
      const obj5 = { type: "THREAD_DELETE", channel: obj };
      DispatcherDefault.dispatch(obj5);
    }
  }
}
function handlePseudoGuildsUpdate() {
  closure_28 = {};
  const pseudoGuilds = PseudoGuildLookup.getPseudoGuilds();
  for (const item10012 of pseudoGuilds) {
    let availability = item10012.availability;
    if (availability.isAvailable()) {
      let channels = item10012.channels;
      let categoryRecords = channels.getCategoryRecords();
      for (const item10025 of categoryRecords) {
        closure_28[item10025.id] = item10025;
        continue;
      }
    }
    continue;
  }
}
function guildChannelCount(id) {
  let length = null;
  if (null != dependencyMap3[id]) {
    const _Object = Object;
    length = Object.keys(dependencyMap3[id]).length;
  }
  return length;
}
const ChannelRecord = fn(5154);
({
  createChannelRecordFromServer: closure_6,
  isPrivate: metroImportDefault,
  GUILD_CHANNEL_TYPES: closure_8,
  THREAD_CHANNEL_TYPES: closure_9,
  ALL_CHANNEL_TYPES: closure_10,
  castChannelRecord: closure_11,
} = ChannelRecord);
const ChannelTypes = fn(1071).ChannelTypes;
const ChannelFlags = fn(5157).ChannelFlags;
let closure_17 = new LoggerDefault("ChannelStore");
let closure_18 = {};
let dependencyMap2 = {};
const dependencyMap3 = {};
const dependencyMap4 = {};
let c22 = null;
const dependencyMap5 = {};
const dependencyMap6 = {};
const dependencyMap7 = {};
let closure_26 = 0;
const dependencyMap8 = {};
const dependencyMap9 = {};
let set = new Set();
let closure_30 = {};
let closure_31 = 0;
let closure_32 = {};
let closure_33 = 0;
let c34 = 0;
const prototype = function ChannelLoader() {
  return Object.create(new.target.prototype);
}.prototype;
prototype["loadAllMissingChannels"] = function loadAllMissingChannels() {
  const guildIds = GuildStore.getGuildIds();
  return this.loadGuildIds(guildIds.filter((item) => !set.has(item)));
};
prototype["loadGuildFromChannelId"] = function loadGuildFromChannelId(channel_id) {
  let guildIds = null;
  if (null != channel_id) {
    const tmp4 = getBasicChannel(channel_id);
    let guild_id;
    if (tmp4 != null) {
      guild_id = tmp4.guild_id;
    }
    items = [guild_id];
    guildIds = prototype.loadGuildIds(items);
  }
  return guildIds;
};
prototype["loadGuildIds"] = function loadGuildIds(items) {
  found = items.filter(found(1258).isNotNullish);
  if (0 === found.length) {
    return null;
  } else {
    let databaseResult = DatabaseDaosDefault.database();
    importDefault = databaseResult;
    if (null == databaseResult) {
      return null;
    } else if (found.some((item) => !set.has(item))) {
      dependencyMap = closure_31;
      return tmp(5198).tryLoadOrResetCacheGatewayAsync(
        "loadChannels",
        asyncGeneratorStep(async () => {
          if (c7 === 2) {
            c7 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp5 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "JSON", done: "+95" };
            }
          } else {
            while (true) {
              c7 = 2;
              let tmp6 = c6;
              if (0 === c6) {
                if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c7 = 3;
                  let obj4 = { value, done: true };
                  return obj4;
                } else {
                  closure_3 = tmp;
                  dependencyMap = tmp6;
                  closure_130_1 = undefined;
                  closure_130_2 = undefined;
                  closure_130_3 = undefined;
                  let mapped = found.map((guildId) => {
                    if (set.has(guildId)) {
                      return null;
                    } else if (null != closure_2_30[guildId]) {
                      const _HermesInternal = HermesInternal;
                      closure_2_17.fileOnly("Skipping loading " + guildId + " because a load is pending");
                      return null;
                    } else {
                      const async = closure_1(closure_2[13]).getAsync(closure_1_1, guildId);
                      const nextPromise = async.then((channels) => {
                        closure_2_17.fileOnly("Lazy loaded channels for " + guildId + " #:" + channels.length);
                        return { guildId, channels };
                      });
                      closure_2_30[guildId] = nextPromise;
                      const obj2 = { guildId, promise: nextPromise };
                      return obj2;
                    }
                  });
                  found = mapped.filter(closure_0(1258).isNotNullish);
                  closure_130_0 = found;
                  c5 = 1;
                  let _Promise = Promise;
                  c6 = 2;
                  c7 = 1;
                  let obj5 = { value: Promise.all(found.map((promise) => promise.promise)), done: false };
                  return obj5;
                }
              } else if (1 === tmp6) {
                c5 = 0;
                closure_130_4 = asyncGeneratorStep;
                let errorResult = closure_1_17.error(
                  `Failed to load channels from disk for ${closure_130_0.map((guildId) => guildId.guildId)}`,
                  closure_130_4,
                );
                databaseResult = closure_130_0;
                closure_0 = closure_130_0[Symbol.iterator]();
                while (closure_0 !== undefined) {
                  c5 = 2;
                  closure_130_3 = tmp29;
                  let guildId = closure_130_3.guildId;
                  delete tmp3[tmp2];
                  c5 = 0;
                  continue;
                }
                throw closure_130_4;
              } else if (2 === tmp6) {
                if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 0;
                  c7 = 3;
                  let obj6 = { value, done: true };
                  return obj6;
                } else {
                  closure_130_1 = value;
                  if (closure_1_31 !== closure_131_2) {
                    let fileOnlyResult = closure_1_17.fileOnly(
                      `lastResetTime has changed, skipping loads for ${closure_130_0.map((guildId) => guildId.guildId)}`,
                    );
                    c5 = 0;
                    c7 = 3;
                    return { value: null, done: true };
                  } else {
                    closure_130_2 = closure_130_1.filter((guildId) => !set.has(guildId.guildId));
                    let obj2 = databaseResult(572);
                    let obj7 = { type: "LOAD_CHANNELS", channels: null };
                    obj7.channels = closure_130_2;
                    c6 = 3;
                    c7 = 1;
                    let obj8 = { value: obj2.dispatch(obj7), done: false };
                    return obj8;
                  }
                }
              } else if (3 === tmp6) {
                if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 0;
                  c7 = 3;
                  let obj = { value, done: true };
                  return obj;
                } else {
                  c5 = 0;
                  c7 = 3;
                  return { value: null, done: true };
                }
              } else {
                c5 = 0;
                closure_0.return();
                throw asyncGeneratorStep;
              }
            }
          }
        }),
      );
    } else {
      return null;
    }
  }
  tmp = found;
};
let closure_35 = { Basic: 0, [0]: "Basic", Full: 1, [1]: "Full" };
const Store = initializeDefault.Store;
class ChannelStore extends Store {}
const prototype2 = ChannelStore.prototype;
prototype2["initialize"] = function initialize() {
  this.waitFor(AuthenticationStore, BasicChannelCacheStore, GuildStore, UserStore);
  this.syncWith(PseudoGuildLookup.getPseudoGuildStores(), handlePseudoGuildsUpdate);
};
prototype2["hasChannel"] = function hasChannel(arg0) {
  return null != getBasicChannel(arg0);
};
prototype2["getBasicChannel"] = function getBasicChannel(arg0) {
  if (null != arg0) {
    return getBasicChannel(arg0);
  }
};
prototype2["getChannel"] = function getChannel(arg0) {
  if (null != arg0) {
    return getChannel(arg0);
  }
};
prototype2["loadAllGuildAndPrivateChannelsFromDisk"] = function loadAllGuildAndPrivateChannelsFromDisk() {
  const guildIds = GuildStore.getGuildIds();
  while (tmp2 !== undefined) {
    let tmp6 = ensureGuildLoaded(tmp3, closure_35.Full, "loadAllGuildAndPrivateChannelsFromDisk");
    continue;
  }
  const merged = Object.assign(closure_19);
  const merged1 = Object.assign(closure_21);
  return {};
};
prototype2["getChannelIds"] = function getChannelIds(guild_id) {
  ensureGuildLoaded(guild_id, closure_35.Basic, "getChannelIds");
  if (null == guild_id) {
    let keys = SnowflakeUtilsDefault.keys(closure_21);
  } else {
    let guildBasicChannels = BasicChannelCacheStore.getGuildBasicChannels(guild_id);
    if (guildBasicChannels == null) {
      guildBasicChannels = dependencyMap3[guild_id];
    }
    if (guildBasicChannels == null) {
      guildBasicChannels = closure_18;
    }
    keys = SnowflakeUtilsDefault.keys(guildBasicChannels);
  }
  return keys;
};
prototype2["getMutablePrivateChannels"] = function getMutablePrivateChannels() {
  return closure_21;
};
prototype2["getMutableBasicGuildChannelsForGuild"] = function getMutableBasicGuildChannelsForGuild(guildId) {
  ensureGuildLoaded(guildId, closure_35.Basic, "getMutableBasicGuildChannelsForGuild");
  let guildBasicChannels = BasicChannelCacheStore.getGuildBasicChannels(guildId);
  if (guildBasicChannels == null) {
    guildBasicChannels = dependencyMap3[guildId];
  }
  if (guildBasicChannels == null) {
    guildBasicChannels = closure_18;
  }
  return guildBasicChannels;
};
prototype2["getMutableGuildChannelsForGuild"] = function getMutableGuildChannelsForGuild(id) {
  ensureGuildLoaded(id, closure_35.Full, "getMutableGuildChannelsForGuild");
  let tmp2 = dependencyMap3[id];
  if (tmp2 == null) {
    tmp2 = closure_18;
  }
  return tmp2;
};
prototype2["getSortedLinkedChannelsForGuild"] = function getSortedLinkedChannelsForGuild(guild_id) {
  let tmp = dependencyMap6[guild_id];
  if (tmp == null) {
    tmp = closure_18;
  }
  const values = applyDefault.values(tmp);
  return values.sort((id, id2) => SnowflakeUtilsDefault.compare(id.id, id2.id));
};
prototype2["getSortedPrivateChannels"] = function getSortedPrivateChannels() {
  const values = applyDefault(closure_21).values();
  const sorted = values.sort((lastMessageId, lastMessageId2) =>
    SnowflakeUtilsDefault.compare(lastMessageId.lastMessageId, lastMessageId2.lastMessageId),
  );
  const obj = applyDefault(closure_21);
  return sorted.reverse().value();
};
prototype2["getDMFromUserId"] = function getDMFromUserId(id) {
  if (null != id) {
    return dependencyMap7[id];
  }
};
prototype2["getDMChannelFromUserId"] = function getDMChannelFromUserId(id) {
  if (null != id) {
    const self = this;
    return this.getChannel(dependencyMap7[id]);
  }
};
prototype2["getMutableDMsByUserIds"] = function getMutableDMsByUserIds() {
  return closure_25;
};
prototype2["getDMUserIds"] = function getDMUserIds() {
  return SnowflakeUtilsDefault.keys(closure_25);
};
prototype2["getPrivateChannelsVersion"] = function getPrivateChannelsVersion() {
  return closure_26;
};
prototype2["getGuildChannelsVersion"] = function getGuildChannelsVersion(arg0) {
  let num = dependencyMap8[arg0];
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype2["getAllThreadsForParent"] = function getAllThreadsForParent(channelId) {
  closure_0 = channelId;
  const values = applyDefault.values(closure_23);
  return values.filter((parent_id) => parent_id.parent_id === closure_0);
};
prototype2["getAllThreadsForGuild"] = function getAllThreadsForGuild(guildId) {
  closure_0 = guildId;
  const values = applyDefault.values(closure_23);
  return values.filter((guild_id) => guild_id.guild_id === closure_0);
};
prototype2["getInitialOverlayState"] = function getInitialOverlayState() {
  const merged = Object.assign(closure_19);
  const merged1 = Object.assign(closure_21);
  const merged2 = Object.assign(closure_23);
  return {};
};
prototype2["getDebugInfo"] = function getDebugInfo() {
  const obj = {
    loadedGuildIds: Array.from(set).sort(SnowflakeUtilsDefault.compare),
    pendingGuildLoads: null,
    guildSizes: null,
  };
  const keys = Object.keys(closure_30);
  obj.pendingGuildLoads = keys.sort(SnowflakeUtilsDefault.compare);
  const keys1 = Object.keys(dependencyMap);
  const sorted = keys1.sort(SnowflakeUtilsDefault.compare);
  obj.guildSizes = sorted.map((item) => {
    let length = null;
    if (null != dependencyMap[item]) {
      const _Object = Object;
      length = Object.keys(dependencyMap[item]).length;
    }
    return "" + item + ": " + length;
  });
  return obj;
};
ChannelStore.displayName = "ChannelStore";
const channelStore = new ChannelStore(DispatcherDefault, {
  BACKGROUND_SYNC: function handleBackgroundSync(guilds) {
    guilds = guilds.guilds;
    dependencyMap = dependencyMap2;
    closure_19 = {};
    dependencyMap2 = {};
    closure_27 = {};
    closure_24 = {};
    let item = guilds.forEach((data_mode) => {
      dependencyMap = data_mode;
      if ("unavailable" === data_mode.data_mode) {
        const id2 = data_mode.id;
        let length = null;
        if (null != dependencyMap2[id2]) {
          const _Object2 = Object;
          length = Object.keys(dependencyMap2[id2]).length;
        }
        const _HermesInternal2 = HermesInternal;
        closure_17.fileOnly(
          "Restoring guild channels b/c unavailable in bg sync, for " + data_mode.id + " #:" + length,
        );
        const item = applyDefault.forEach(dependencyMap[data_mode.id], setGuildChannel);
      } else if ("partial" === data_mode.data_mode) {
        const id = data_mode.id;
        let length1 = null;
        if (null != dependencyMap2[id]) {
          const _Object = Object;
          length1 = Object.keys(dependencyMap2[id]).length;
        }
        const _HermesInternal = HermesInternal;
        closure_17.fileOnly("Restoring guild channels b/c partial in bg sync, for " + data_mode.id + " #:" + length1);
        const item1 = applyDefault.forEach(dependencyMap[data_mode.id], setGuildChannel);
        let deleted_channel_ids = data_mode.partial_updates.deleted_channel_ids;
        if (deleted_channel_ids == null) {
          deleted_channel_ids = [];
        }
        if (deleted_channel_ids.length > 0) {
          ensureGuildLoaded(data_mode.id, Full.Full, "handleBackgroundSync");
          const item2 = deleted_channel_ids.forEach((item) => {
            closure_1_45(closure_1_19[item]);
          });
        }
        const channels = data_mode.partial_updates.channels;
        if (channels != null) {
          const item3 = channels.forEach((item) => {
            const tmp3 = closure_2_6(item, data_mode.id);
            ({ id, guild_id } = tmp3);
            closure_19[id] = tmp3;
            let obj = dependencyMap[guild_id];
            if (obj == null) {
              obj = {};
            }
            dependencyMap[guild_id] = obj;
            dependencyMap[guild_id][id] = tmp3;
            let num = dependencyMap3[guild_id];
            if (num == null) {
              num = 0;
            }
            dependencyMap3[guild_id] = num + 1;
            if (null != tmp3.linkedLobby) {
              let obj2 = dependencyMap2[guild_id];
              if (obj2 == null) {
                obj2 = {};
              }
              dependencyMap2[guild_id] = obj2;
              dependencyMap2[guild_id][id] = tmp3;
            } else if (dependencyMap2[guild_id] != null) {
              delete tmp2[tmp];
            }
          });
        }
      } else {
        const _HermesInternal3 = HermesInternal;
        closure_17.fileOnly("BG sync contained full channels for " + data_mode.id + " #:" + data_mode.channels.length);
        deleteGuildChannels(data_mode.id);
        set.add(data_mode.id);
        BasicChannelCacheStore.restored(data_mode.id);
        const channels1 = data_mode.channels;
        const item4 = channels1.forEach((item) => {
          const tmp3 = closure_2_6(item, data_mode.id);
          ({ id, guild_id } = tmp3);
          closure_19[id] = tmp3;
          let obj = dependencyMap[guild_id];
          if (obj == null) {
            obj = {};
          }
          dependencyMap[guild_id] = obj;
          dependencyMap[guild_id][id] = tmp3;
          let num = dependencyMap3[guild_id];
          if (num == null) {
            num = 0;
          }
          dependencyMap3[guild_id] = num + 1;
          if (null != tmp3.linkedLobby) {
            let obj2 = dependencyMap2[guild_id];
            if (obj2 == null) {
              obj2 = {};
            }
            dependencyMap2[guild_id] = obj2;
            dependencyMap2[guild_id][id] = tmp3;
          } else if (dependencyMap2[guild_id] != null) {
            delete tmp2[tmp];
          }
        });
      }
    });
  },
  CACHE_LOADED_LAZY: function handleLazyCacheLoaded(guilds) {
    closure_33 = Math.max(closure_33, guilds.guilds.length);
    while (tmp !== undefined) {
      let tmp4 = _slicedToArray(tmp2, 2);
      [tmp5, arr] = tmp4;
      let _HermesInternal = HermesInternal;
      let fileOnlyResult = closure_17.fileOnly(
        "Lazy cache contained full guild channels for " + tmp5 + " #:" + arr.length,
      );
      let addResult = set.add(tmp5);
      for (const item10036 of arr) {
        let tmp14 = setChannel(closure_1_11(item10036));
        continue;
      }
      continue;
    }
    tmp = guilds.guildChannels[Symbol.iterator]();
  },
  CACHE_LOADED: function handleCacheLoaded(guilds) {
    closure_33 = Math.max(closure_33, guilds.guilds.length);
    const initialGuildChannels = guilds.initialGuildChannels;
    items = [guilds.privateChannels, initialGuildChannels];
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      for (const item10021 of nextResult) {
        let obj = deserializeChannels;
        let tmp8 = setChannel(obj.deserializeChannel(closure_1_11(item10021)));
        continue;
      }
      continue;
    }
    const first = initialGuildChannels[0];
    let guild_id;
    if (first != null) {
      guild_id = first.guild_id;
    }
    if (null != guild_id) {
      const _HermesInternal = HermesInternal;
      closure_17.fileOnly("Early cache contained full guild channels for " + guild_id);
      set.add(guild_id);
    }
  },
  CHANNEL_CREATE: function handleChannelCreate(channel) {
    setChannel(channel.channel);
  },
  CHANNEL_DELETE: handleDeleteChannel,
  CHANNEL_RECIPIENT_ADD: function handleAddRecipient(channelId) {
    const obj = getChannel(channelId.channelId);
    let isPrivateResult;
    const id = AuthenticationStore.getId();
    if (obj != null) {
      isPrivateResult = obj.isPrivate();
    }
    let flag = isPrivateResult;
    if (flag) {
      setChannel(obj.addRecipient(channelId.user.id, channelId.nick, id));
      flag = true;
    }
    return flag;
  },
  CHANNEL_RECIPIENT_REMOVE: function handleRemoveRecipient(channelId) {
    const obj = getChannel(channelId.channelId);
    let isPrivateResult;
    if (obj != null) {
      isPrivateResult = obj.isPrivate();
    }
    let flag = isPrivateResult;
    if (flag) {
      setChannel(obj.removeRecipient(channelId.user.id));
      flag = true;
    }
    return flag;
  },
  CHANNEL_UPDATES: function handleUpdateChannels(arg0) {
    ({ channels, channels: channels2 } = arg0);
    const someResult = channels.some((id) => {
      const obj = getChannel(id.id);
      let isNSFWResult1;
      if (obj != null) {
        isNSFWResult1 = obj.isNSFW();
      }
      let tmp3 = id.isNSFW() !== isNSFWResult1;
      if (!tmp3) {
        let type;
        if (obj != null) {
          type = obj.type;
        }
        tmp3 = id.type !== type;
      }
      return tmp3;
    });
    while (tmp2 !== undefined) {
      let tmp5 = setChannel(tmp3);
      continue;
    }
    if (someResult) {
      const _Object = Object;
      const values = Object.values(closure_23);
      const item = values.forEach((item) => setChannel(item));
    }
    tmp2 = channels2[Symbol.iterator]();
  },
  CONNECTION_OPEN_SUPPLEMENTAL: function handleConnectionOpenSupplemental(lazyPrivateChannels) {
    lazyPrivateChannels = lazyPrivateChannels.lazyPrivateChannels;
    if (null != _null) {
      closure_21 = {};
      const item = _null.forEach(setPrivateChannel);
    }
    const item1 = lazyPrivateChannels.forEach(setPrivateChannel);
  },
  CONNECTION_OPEN: function handleConnectionOpen(arg0) {
    closure_25 = {};
    closure_19 = {};
    closure_20 = {};
    closure_24 = {};
    closure_23 = {};
    closure_27 = {};
    closure_32 = {};
    closure_30 = {};
    closure_31 = Date.now();
    ({ initialPrivateChannels: c22, initialPrivateChannels } = arg0);
    const item = initialPrivateChannels.forEach(setPrivateChannel);
    const iter = arg0.guilds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp4 = nextResult;
      if ("partial" === nextResult.dataMode) {
        let arr = applyDefault;
        let item1 = arr.forEach(tmp[tmp4.id], setGuildChannel);
        let _HermesInternal = HermesInternal;
        let fileOnlyResult = closure_17.fileOnly(
          "Restoring guild channels for " + tmp4.id + " #:" + guildChannelCount(tmp4.id),
        );
      }
      let tmp15 = handleOneGuildCreate(tmp4);
      continue;
    }
    handlePseudoGuildsUpdate();
    tmp = closure_20;
  },
  CHANNEL_PERMISSIONS_PUT_OVERWRITE_SUCCESS: function handlePutOverwriteSuccess(overwrite) {
    overwrite = overwrite.overwrite;
    const obj = getChannel(overwrite.channelId);
    if (null == obj) {
      return false;
    } else {
      const obj2 = {};
      const merged = Object.assign(obj.permissionOverwrites);
      obj2[overwrite.id] = overwrite;
      setChannel(obj.set("permissionOverwrites", obj2));
    }
  },
  CHANNEL_PERMISSIONS_DELETE_OVERWRITE_SUCCESS: function handleDeleteOverwriteSuccess(channelId) {
    const obj = getChannel(channelId.channelId);
    if (null == obj) {
      return false;
    } else {
      const obj2 = {};
      const merged = Object.assign(obj.permissionOverwrites);
      delete tmp2[tmp];
      setChannel(obj.set("permissionOverwrites", obj2));
    }
  },
  GUILD_CREATE: function handleCreateGuild(guild) {
    handleOneGuildCreate(guild.guild);
  },
  GUILD_DELETE: function handleGuildDelete(guild) {
    closure_17.fileOnly("GuildDelete of " + guild.guild.id);
    deleteGuildChannels(guild.guild.id);
    set.delete(guild.guild.id);
    BasicChannelCacheStore.invalidate(guild.guild.id);
  },
  LOAD_ARCHIVED_THREADS_SUCCESS: handleLoadArchivedThreadsSuccess,
  LOAD_CHANNELS: function handleLoadChannels(arg0) {
    const iter = arg0.channels[Symbol.iterator]();
    while (iter !== undefined) {
      ({ guildId, channels } = nextResult);
      let _HermesInternal = HermesInternal;
      let fileOnlyResult = closure_17.fileOnly("Lazy loaded guild channels for " + guildId);
      let tmp6 = deserializeChannelsDefault(channels);
      let addResult = set.add(guildId);
      let restoredResult = BasicChannelCacheStore.restored(guildId);
      for (const item10033 of channels) {
        let _Object = Object;
        if (!Object.hasOwn(closure_19, item10033.id)) {
          let tmp18 = setGuildChannel(closure_1_11(item10033));
        }
        continue;
      }
      continue;
    }
    return false;
  },
  LOAD_MESSAGES_AROUND_SUCCESS: handleLoadMessages,
  LOAD_MESSAGES_SUCCESS: handleLoadMessages,
  LOAD_THREADS_SUCCESS: handleLoadArchivedThreadsSuccess,
  LOGOUT: function handleLogout() {
    closure_17.fileOnly("initializeClear()");
    closure_25 = {};
    closure_19 = {};
    closure_20 = {};
    closure_27 = {};
    closure_24 = {};
    closure_21 = {};
    closure_32 = {};
    closure_23 = {};
    set = new Set();
    closure_30 = {};
    closure_31 = Date.now();
  },
  OVERLAY_INITIALIZE: function handleInitialize(arg0) {
    while (tmp !== undefined) {
      let obj = deserializeChannels;
      let tmp7 = setChannel(obj.deserializeChannel(closure_1_11(tmp2)));
      continue;
    }
    tmp = arg0.channels[Symbol.iterator]();
  },
  SEARCH_MESSAGES_SUCCESS: handleSearchMessagesSuccess,
  MOD_VIEW_SEARCH_MESSAGES_SUCCESS: handleSearchMessagesSuccess,
  THREAD_CREATE: handleThreadCreateOrUpdate,
  THREAD_DELETE: handleDeleteChannel,
  THREAD_LIST_SYNC: function handleThreadListSync(threads) {
    threads = threads.threads;
    const item = threads.forEach((type) => {
      if (set.has(type.type)) {
        setChannel(type);
      }
    });
  },
  THREAD_UPDATE: handleThreadCreateOrUpdate,
});
const size = fn(2);
let result = size.fileFinishedImporting("stores/ChannelStore.tsx");

export default channelStore;
export const ChannelLoader = prototype;
