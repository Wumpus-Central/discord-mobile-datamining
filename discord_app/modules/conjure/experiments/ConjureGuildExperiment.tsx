// discord_app/modules/conjure/experiments/ConjureGuildExperiment.tsx
import ConjureUserExperiment from "ConjureUserExperiment.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = globalThis.__r;

require = fn;
function isConjureGuildEnabled(arg0) {
  ({ guildId, location: _location } = arg0);
  let tmp = null != guildId;
  if (tmp) {
    const obj = { guildId, location: _location };
    const config = closure_4.getConfig(obj);
    ({ enabled, requiresUserExperiment } = config);
    if (enabled) {
      let isConjureUserEnabledResult = !requiresUserExperiment;
      if (requiresUserExperiment) {
        const obj3 = { location: _location };
        const obj4 = { autoTrackExposure: true };
        isConjureUserEnabledResult = ConjureUserExperiment.isConjureUserEnabled(obj3, obj4);
      }
      enabled = isConjureUserEnabledResult;
    }
    tmp = enabled;
  }
  return tmp;
}
function hasConjureGuild(arg0, DMAppChannel) {
  const obj = arg0[Symbol.iterator]();
  while (obj !== undefined) {
    let obj2 = { guildId: tmp.id, location: DMAppChannel };
    if (isConjureGuildEnabled(obj2)) {
      obj.return();
      let flag = true;
      return true;
    }
  }
  return false;
}
function isConjureGuildEnabledWithoutExposure(id, ConjureServerApplicationIds) {
  const config = closure_4.getConfig(
    { guildId: id, location: ConjureServerApplicationIds },
    { autoTrackExposure: false },
  );
  ({ enabled, requiresUserExperiment } = config);
  if (enabled) {
    let isConjureUserEnabledResult = !requiresUserExperiment;
    if (requiresUserExperiment) {
      const obj3 = { location: ConjureServerApplicationIds };
      const obj4 = { autoTrackExposure: false };
      isConjureUserEnabledResult = ConjureUserExperiment.isConjureUserEnabled(obj3, obj4);
    }
    enabled = isConjureUserEnabledResult;
  }
  return enabled;
}
function hasConjureGuildWithoutExposure(ConjureProjectReconnectManager) {
  const values = Object.values(GuildStore.getGuilds());
  for (const item10012 of values) {
    if (isConjureGuildEnabledWithoutExposure(item10012.id, arg0)) {
      obj.return();
      let flag = true;
      return true;
    }
  }
  return false;
}
const EMPTY_STRING_SNOWFLAKE_ID = fn(1071).EMPTY_STRING_SNOWFLAKE_ID;
const ApexExperiment = fn(1454);
let closure_4 = ApexExperiment.createApexExperiment({
  name: "2026-07-vibegrations-guild",
  kind: "guild",
  defaultConfig: { enabled: false, requiresUserExperiment: false },
  variations: {
    0: { enabled: false, requiresUserExperiment: false },
    1: { enabled: true, requiresUserExperiment: false },
    2: { enabled: true, requiresUserExperiment: true },
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/experiments/ConjureGuildExperiment.tsx");

export function useIsConjureGuildEnabled(arg0) {
  ({ guildId, location: _location } = arg0);
  let enabled;
  let requiresUserExperiment;
  if (guildId == null) {
    guildId = EMPTY_STRING_SNOWFLAKE_ID;
  }
  const config = closure_4.useConfig({ guildId, location: _location });
  enabled = config.enabled;
  requiresUserExperiment = config.requiresUserExperiment;
  items = [_location(enabled[2]).ApexExperimentStore];
  const items1 = [enabled, requiresUserExperiment, _location];
  return _location(enabled[4]).useStateFromStores(
    items,
    () => {
      let tmp = enabled;
      if (enabled) {
        let isConjureUserEnabledResult = !requiresUserExperiment;
        if (requiresUserExperiment) {
          const obj2 = { location: tmp3 };
          const obj3 = { autoTrackExposure: true };
          isConjureUserEnabledResult = ConjureUserExperiment.isConjureUserEnabled(obj2, obj3);
        }
        tmp = isConjureUserEnabledResult;
      }
      return tmp;
    },
    items1,
  );
}
export { isConjureGuildEnabled };
export { hasConjureGuild };
export function hasConjureExperimentGuild(guildsArray, useConjureServerWidgetOffers) {
  const obj = guildsArray[Symbol.iterator]();
  while (obj !== undefined) {
    let obj2 = { guildId: tmp.id, location: useConjureServerWidgetOffers };
    if (closure_4.getConfig(obj2).enabled) {
      obj.return();
      let flag = true;
      return true;
    }
  }
  return false;
}
export { isConjureGuildEnabledWithoutExposure };
export { hasConjureGuildWithoutExposure };
export function useHasConjureGuild(ConjureAppProfileActions, arg1) {
  _require = ConjureAppProfileActions;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.autoTrackExposure;
  if (flag === undefined) {
    flag = true;
  }
  items = [GuildStore, require("ApexExperiment").ApexExperimentStore];
  const items1 = [ConjureAppProfileActions, flag];
  return require("initialize").useStateFromStores(
    items,
    () => {
      if (flag) {
        const _Object = Object;
        let tmp3 = hasConjureGuild(Object.values(GuildStore.getGuilds()), closure_0);
      } else {
        tmp3 = hasConjureGuildWithoutExposure(closure_0);
      }
      return tmp3;
    },
    items1,
  );
}
