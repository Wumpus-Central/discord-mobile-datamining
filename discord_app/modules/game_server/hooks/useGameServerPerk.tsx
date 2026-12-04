// === Module 13390: useGameServerPerk ===

// Module 13390 (useGameServerPerk)
import util from "util" /* 1113 */;
import _modDef3462 from "module_3462" /* 3462 */;
import _modDef13392 from "module_13392" /* 13392 */;
import noop from "module_19" /* 19 */;
import GameServerStore from "GameServerStore" /* 8481 */;

const require = globalThis.__r;

require = fn;
let closure_5 = fn(8486).GAME_SERVER_POWERUP_SKU_ID;
const GuildPowerupType = fn(8485).GuildPowerupType;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerPerk.tsx");

export default function useGameServerPerk(guildId) {
  _require = guildId;
  const gameServerEnabled = require("GameServerExperiment").useGameServerEnabled(guildId, "useGameServerPerk");
  let obj = require("GameServerExperiment");
  items = [gameName2];
  stateFromStores = require("initialize").useStateFromStores(items, () => GameServerStore.getLowestGameCostForGuild(closure_0));
  const tmp3 = gameServerEnabled(stateFromStores[6])();
  const gameName = tmp3.gameName;
  gameName2 = tmp3.gameName2;
  const items1 = [gameServerEnabled, stateFromStores, gameName, gameName2];
  return gameName.useMemo(() => {
    let tmp = null;
    if (gameServerEnabled) {
      tmp = null;
      if (null != stateFromStores) {
        const obj = { skuId, title: null, description: null, cost: null, dependencies: null, type: null, animatedImageUrl: null, staticImageUrl: null };
        const intl = util.intl;
        obj.title = intl.string(_modDef3462["B3OfL/"]);
        const intl2 = util.intl;
        const obj2 = { gameName, gameName2 };
        obj.description = intl2.format(_modDef3462["+UqyGU"], obj2);
        obj.cost = tmp2;
        obj.dependencies = [];
        obj.type = GuildPowerupType.PERK;
        obj.animatedImageUrl = _modDef13392;
        obj.staticImageUrl = _modDef13392;
        tmp = obj;
      }
    }
    return tmp;
  }, items1);
};