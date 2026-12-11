// === Module 13588: useGameServerFeaturedGameNames ===

// Module 13588 (useGameServerFeaturedGameNames)
import util from "util" /* 1113 */;
import _modDef3439 from "module_3439" /* 3439 */;
import useGame from "useGame" /* 9374 */;
import GameServerConstants from "GameServerConstants" /* 8521 */;
import size from "module_2" /* 2 */;

({ MINECRAFT_GAME_ID: c3, HYTALE_GAME_ID: closure_4 } = GameServerConstants);
const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerFeaturedGameNames.tsx");

export default function useGameServerFeaturedGameNames() {
  const data = useGame.useGame(React3).data;
  const data2 = useGame.useGame(React4).data;
  let name;
  if (data != null) {
    name = data.name;
  }
  if (name == null) {
    const intl = util.intl;
    name = intl.string(_modDef3439["1Ar+xX"]);
  }
  const obj3 = { gameName: name, gameName2: null };
  let name1;
  if (data2 != null) {
    name1 = data2.name;
  }
  if (name1 == null) {
    const intl2 = util.intl;
    name1 = intl2.string(_modDef3439.GpNuPI);
  }
  obj3.gameName2 = name1;
  return obj3;
};