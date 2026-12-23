// discord_app/modules/conjure/contextual_entry_points/useCanShowConjureContextualEntryPoint.tsx
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting(
  "modules/conjure/contextual_entry_points/useCanShowConjureContextualEntryPoint.tsx",
);

export default function useCanShowConjureContextualEntryPoint(guildId, location) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const isConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled({ guildId, location });
  const obj2 = { guildId, location };
  let hasConjureGuild = ConjureGuildExperiment.useHasConjureGuild(location, { autoTrackExposure: false });
  if (flag) {
    if (null != guildId) {
      hasConjureGuild = isConjureGuildEnabled;
    }
    flag = hasConjureGuild;
  }
  return flag;
}
