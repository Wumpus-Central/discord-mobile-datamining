// discord_app/modules/intelligence_layer/search/SmartSearchExperiments.tsx
import ConversationExperiments from "../../conversations/ConversationExperiments.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = globalThis.__r;

require = fn;
const GuildFeatures = fn(1071).GuildFeatures;
let ApexExperiment = fn(1453);
const apexExperiment = ApexExperiment.createApexExperiment({
  kind: "user",
  name: "2026-09-mobile-nlp-search-user-flag",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
ApexExperiment = fn(1453);
const apexExperiment1 = ApexExperiment.createApexExperiment({
  kind: "guild",
  name: "2026-09-mobile-nlp-search-guild-experiment",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/intelligence_layer/search/SmartSearchExperiments.tsx");

export const NlpSearchUserExperiment = apexExperiment;
export const NlpSearchGuildExperiment = apexExperiment1;
export function guildIsDiscoverable(guildId) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = GuildStore;
  }
  const guild = obj.getGuild(guildId);
  let flag;
  if (guild != null) {
    const features = guild.features;
    flag = features.has(GuildFeatures.DISCOVERABLE);
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function isNlpSearchEnabled(guildId, suggested_searches) {
  const guild = GuildStore.getGuild(guildId);
  let flag;
  if (guild != null) {
    const features = guild.features;
    flag = features.has(GuildFeatures.DISCOVERABLE);
  }
  if (flag == null) {
    flag = false;
  }
  if (flag) {
    if (obj.isConversationDebugUXEnabled(guildId, suggested_searches)) {
      return true;
    } else {
      const obj2 = { location: suggested_searches };
      let enabled = apexExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
      const obj3 = { guildId, location: suggested_searches };
      if (enabled) {
        enabled = apexExperiment1.getConfig(obj3, { autoTrackExposure: false }).enabled;
      }
      return enabled;
    }
    obj = ConversationExperiments;
  } else {
    return false;
  }
}
export function useIsNlpSearchEnabled(guildId, fetch_answer) {
  _require = guildId;
  items = [GuildStore];
  const items1 = [guildId];
  let stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let tmp2 = null != closure_0;
      if (tmp2) {
        if (GuildStore !== undefined) {
          const guild = GuildStore.getGuild(tmp);
          let flag;
          if (guild != null) {
            const features = guild.features;
            flag = features.has(GuildFeatures.DISCOVERABLE);
          }
          if (flag == null) {
            flag = false;
          }
          tmp2 = flag;
        }
      }
      return tmp2;
    },
    items1,
  );
  const obj = require("initialize");
  let isConversationDebugUXEnabled = require("ConversationExperiments").useIsConversationDebugUXEnabled(
    guildId,
    fetch_answer,
  );
  let enabled = apexExperiment.useConfig({ location: fetch_answer }, { autoTrackExposure: false }).enabled;
  if (guildId == null) {
    const str = "";
  }
  if (stateFromStores) {
    if (!isConversationDebugUXEnabled) {
      if (enabled) {
        enabled = apexExperiment1.useConfig(obj4, { autoTrackExposure: false }).enabled;
      }
      isConversationDebugUXEnabled = enabled;
    }
    stateFromStores = isConversationDebugUXEnabled;
  }
  return stateFromStores;
}
