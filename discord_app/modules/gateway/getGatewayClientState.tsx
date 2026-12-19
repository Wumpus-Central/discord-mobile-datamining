// discord_app/modules/gateway/getGatewayClientState.tsx
import isCacheEnabled from "../cache/isCacheEnabled.native.tsx";
import GuildVersionsDefault from "../app_database/modules/GuildVersions.tsx";
import KvCacheVersionDefault from "../app_database/modules/KvCacheVersion.tsx";
import NonGuildVersionsDefault from "../app_database/modules/NonGuildVersions.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_5 = async function _getGatewayClientState() {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_1 = tmp2;
          closure_0 = tmp5;
          closure_128_0 = undefined;
          closure_128_1 = undefined;
          closure_128_2 = undefined;
          closure_128_3 = undefined;
          if (obj12.isCacheEnabled()) {
            items = [GuildVersionsDefault.getCommittedVersions(), , ];
            items[1] = NonGuildVersionsDefault.getCommittedVersions();
            items[2] = KvCacheVersionDefault.canUseGuildVersions();
            c2 = 1;
            c3 = 1;
            const obj5 = { value: Promise.all(items), done: false };
            return obj5;
          } else {
            const obj9 = { guild_versions: {} };
            c3 = 3;
            const obj10 = { value: obj9, done: true };
            return obj10;
          }
          obj12 = isCacheEnabled;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj11 = { value, done: true };
        return obj11;
      } else {
        closure_128_0 = value;
        closure_128_1 = closure_129_3(closure_128_0, 3);
        closure_128_2 = closure_128_1[0];
        closure_128_3 = closure_128_1[1];
        if (closure_128_1[2]) {
          const obj = { guild_versions: closure_128_2, highest_last_message_id: closure_128_3.highest_last_message_id, read_state_version: closure_128_3.read_state_version, user_guild_settings_version: closure_128_3.user_guild_settings_version, user_settings_version: closure_128_3.user_settings_version, private_channels_version: closure_128_3.private_channels_version, api_code_version: closure_128_3.api_code_version, initial_guild_id: null };
          let initial_guild_id;
          if (!obj2.isPseudoGuildId(closure_128_3.initial_guild_id)) {
            initial_guild_id = closure_128_3.initial_guild_id;
          }
          obj.initial_guild_id = initial_guild_id;
          obj2 = closure_129_0(closure_129_2[6]);
        } else {
          { guild_versions: null }[0] = {};
        }
        c3 = 3;
      }
    } catch (tmp27) {
      c3 = tmp;
      throw tmp27;
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/gateway/getGatewayClientState.tsx");

export default function getGatewayClientState() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};