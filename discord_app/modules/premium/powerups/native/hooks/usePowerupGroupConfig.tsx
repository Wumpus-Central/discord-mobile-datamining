// === Module 13543: usePowerupGroupConfig ===

// Module 13543 (usePowerupGroupConfig)
import util from "util" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import _modDef2911 from "module_2911" /* 2911 */;
import GuildTagUtils from "GuildTagUtils" /* 8705 */;
import _modDef13544 from "module_13544" /* 13544 */;
import _modDef13545 from "module_13545" /* 13545 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5109 */;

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
      obj2.title = intl.string(_modDef2911.KC9HRW);
      const intl2 = util.intl;
      obj2.description = intl2.string(_modDef2911.GJiSmP);
      const obj3 = { staticUrl: _modDef13544, animatedUrl: _modDef13545 };
      obj2.image = obj3;
      let stringResult;
      if (!stateFromStores) {
        const intl3 = util.intl;
        stringResult = intl3.string(_modDef2911.lvk1Gc);
      }
      obj2.disabledReason = stringResult;
      return obj2;
    } else {
      GlobalUtils.assertNever(tmp.group);
    }
  }, items1);
};