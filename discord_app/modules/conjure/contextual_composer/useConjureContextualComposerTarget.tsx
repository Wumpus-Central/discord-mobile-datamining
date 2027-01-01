// === Module 11370: useConjureContextualComposerTarget ===

// Module 11370 (useConjureContextualComposerTarget)
import conjureTarget from "conjureTarget" /* 11357 */;
import useConjureProjects from "useConjureProjects" /* 11371 */;
import conjureCreateForm from "conjureCreateForm" /* 11372 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/useConjureContextualComposerTarget.tsx");

export default function useConjureContextualComposerTarget(surface, ConjureProjectServerChange) {
  let tmp = "profile_widget" === surface.surface;
  if (!tmp) {
    tmp = "personal" === surface.surface;
  }
  const conjureEligibleGuilds = useConjureProjects.useConjureEligibleGuilds(ConjureProjectServerChange);
  let str2 = surface.guildId;
  if (str2 == null) {
    str2 = "";
  }
  const combined = "" + surface.surface + ":" + str2;
  [tmp6, dependencyMap] = noop.useState(null);
  let key;
  if (tmp6 != null) {
    key = tmp6.key;
  }
  let target = null;
  if (key === combined) {
    target = tmp6.target;
  }
  items = [combined];
  const callback = noop.useCallback((target) => {
    dependencyMap({ key: combined, target });
  }, items);
  if (tmp) {
    const obj3 = { target: conjureTarget.CONJURE_TARGET_USER, guilds: [], canChangeTarget: false, effectiveGuildId: null, setTarget: callback };
    return obj3;
  } else {
    if (null != surface.guildId) {
      if (tmp2Result.isConjureEligibleGuild(conjureEligibleGuilds, surface.guildId)) {
        let guildId = surface.guildId;
      }
      let tmp11 = guildId;
      if (null != target) {
        if (target === conjureTarget.CONJURE_TARGET_USER) {
          tmp11 = target;
        } else {
          conjureCreateForm;
          tmp11 = guildId;
        }
      }
      let tmp12 = null;
      if (null != tmp11) {
        tmp12 = null;
        if (tmp11 !== conjureTarget.CONJURE_TARGET_USER) {
          tmp12 = tmp11;
        }
      }
      const obj4 = { target: tmp11, guilds: conjureEligibleGuilds, canChangeTarget: conjureEligibleGuilds.length > 0, effectiveGuildId: tmp12, setTarget: callback };
      return obj4;
    }
    if ("overlay" === surface.surface) {
      guildId = conjureTarget.CONJURE_TARGET_USER;
    } else {
      guildId = null;
    }
  }
  const tmp5 = _slicedToArray(noop.useState(null), 2);
};