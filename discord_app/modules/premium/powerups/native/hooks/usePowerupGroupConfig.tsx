// === Module 13466: usePowerupGroupConfig ===

// Module 13466 (usePowerupGroupConfig)
import util from "util" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import _modDef2906 from "module_2906" /* 2906 */;
import GuildTagUtils from "GuildTagUtils" /* 8645 */;
import _modDef13467 from "module_13467" /* 13467 */;
import _modDef13468 from "module_13468" /* 13468 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/powerups/native/hooks/usePowerupGroupConfig.tsx");

export default function usePowerupGroupConfig(arg0, arg1) {
  _require = arg0;
  const group = arg1;
  items = [GuildStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let guildSupportsTagsResult = null != guild;
    if (guildSupportsTagsResult) {
      guildSupportsTagsResult = GuildTagUtils.guildSupportsTags(guild);
    }
    return guildSupportsTagsResult;
  });
  const items1 = [arg1, stateFromStores];
  return noop.useMemo(() => {
    if ("guildTagsBadgePacks" === group.group) {
      const obj2 = { title: null, description: null, image: null, disabledReason: null, badge: "JSON", forceStaticImages: "JSON" };
      const intl = util.intl;
      obj2.title = intl.string(_modDef2906.KC9HRW);
      const intl2 = util.intl;
      obj2.description = intl2.string(_modDef2906.GJiSmP);
      const obj3 = { staticUrl: _modDef13467, animatedUrl: _modDef13468 };
      obj2.image = obj3;
      let stringResult;
      if (!stateFromStores) {
        const intl3 = util.intl;
        stringResult = intl3.string(_modDef2906.lvk1Gc);
      }
      obj2.disabledReason = stringResult;
      return obj2;
    } else {
      GlobalUtils.assertNever(tmp.group);
    }
  }, items1);
};