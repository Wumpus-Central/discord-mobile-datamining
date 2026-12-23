// === Module 16203: useCanShowConjureContextualEntryPoint ===

// Module 16203 (useCanShowConjureContextualEntryPoint)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/contextual_entry_points/useCanShowConjureContextualEntryPoint.tsx");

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
};