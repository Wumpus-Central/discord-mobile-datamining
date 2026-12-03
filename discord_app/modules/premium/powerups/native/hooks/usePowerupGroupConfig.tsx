// === Module 13301: usePowerupGroupConfig ===

// Module 13301 (usePowerupGroupConfig)
import util from "util" /* 1112 */;
import GlobalUtils from "GlobalUtils" /* 1256 */;
import _modDef2934 from "module_2934" /* 2934 */;
import GuildTagUtils from "GuildTagUtils" /* 8604 */;
import _modDef13302 from "module_13302" /* 13302 */;
import _modDef13303 from "module_13303" /* 13303 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5022 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/powerups/native/hooks/usePowerupGroupConfig.tsx");

export default function usePowerupGroupConfig(arg0, arg1) {
  _require = arg0;
  const group = arg1;
  items = [GuildStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    guild = GuildStore.getGuild(closure_0);
    let guildSupportsTagsResult = null != guild;
    if (guildSupportsTagsResult) {
      guildSupportsTagsResult = GuildTagUtils.guildSupportsTags(guild);
    }
    return guildSupportsTagsResult;
  });
  const items1 = [arg1, stateFromStores];
  return noop.useMemo(() => {
    if ("guildTagsBadgePacks" === group.group) {
      const obj2 = { title: null, description: null, image: null, disabledReason: null, badge: "JSON", forceStaticImages: "no-hide-descendants" };
      const intl = util.intl;
      obj2.title = intl.string(_modDef2934.KC9HRW);
      const intl2 = util.intl;
      obj2.description = intl2.string(_modDef2934.GJiSmP);
      const obj3 = { staticUrl: _modDef13302, animatedUrl: _modDef13303 };
      obj2.image = obj3;
      let stringResult;
      if (!stateFromStores) {
        const intl3 = util.intl;
        stringResult = intl3.string(_modDef2934.lvk1Gc);
      }
      obj2.disabledReason = stringResult;
      return obj2;
    } else {
      GlobalUtils.assertNever(tmp.group);
    }
  }, items1);
};