// === Module 11550: useOrderedConjureTargetGuilds ===

// Module 11550 (useOrderedConjureTargetGuilds)
import useConjureProjectGroupsDefault from "useConjureProjectGroups" /* 11551 */;
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useOrderedConjureTargetGuilds.tsx");

export default function useOrderedConjureTargetGuilds(arg0) {
  const servers = useConjureProjectGroupsDefault("").servers;
  items = [arg0, servers];
  return noop.useMemo(() => {
    if (length.length > 1) {
      if (0 !== servers.length) {
        const _Map = Map;
        const item = servers.forEach((guildId, index) => map.set(guildId.guildId, index));
        items = [];
        HermesBuiltin.arraySpread(length, 0);
        return items.sort((id, id2) => {
          value = map.get(id.id);
          const value2 = map.get(id2.id);
          if (null != value) {
            if (null != value2) {
              let num = value - value2;
            }
            return num;
          }
          num = -1;
          if (null == value) {
            let num2 = 0;
            if (null != value2) {
              num2 = 1;
            }
            num = num2;
          }
        });
      }
    }
    return length;
  }, items);
};