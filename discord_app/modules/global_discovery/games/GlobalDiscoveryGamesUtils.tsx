// discord_app/modules/global_discovery/games/GlobalDiscoveryGamesUtils.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2346 from "GlobalDiscoveryGames.messages.js";
import CategoryId from "../../../../discord_common/js/shared/shared-constants/CategoryId.tsx";
import _mod18306 from "../../../../_runtime/metro/18306__.js";
import GlobalDiscoveryGamesConstants from "GlobalDiscoveryGamesConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({
  GLOBAL_DISCOVERY_GAMES_TRENDING_MAX_CATEGORY_LABELS: c2,
  GLOBAL_DISCOVERY_GAMES_TRENDING_NEW_RELEASE_WINDOW_DAYS: c3,
} = GlobalDiscoveryGamesConstants);
let obj = {};
obj[CategoryId.CategoryId.ADVENTURE] = _modDef2346.iscHqp;
obj[CategoryId.CategoryId.CRAFTING] = _modDef2346.xwhzzz;
obj[CategoryId.CategoryId.FANTASY] = _modDef2346["C/c3om"];
obj[CategoryId.CategoryId.FPS] = _modDef2346.k5Z9iC;
obj[CategoryId.CategoryId.HORROR] = _modDef2346.kPg4Tj;
obj[CategoryId.CategoryId.INDIE] = _modDef2346.GrAPLS;
obj[CategoryId.CategoryId.MMO] = _modDef2346.eCCPlU;
obj[CategoryId.CategoryId.OPEN_WORLD] = _modDef2346.Tf238f;
obj[CategoryId.CategoryId.RPG] = _modDef2346.JnJaJN;
obj[CategoryId.CategoryId.SANDBOX] = _modDef2346.HhlHYu;
obj[CategoryId.CategoryId.SCI_FI] = _modDef2346["3CQ9xv"];
obj[CategoryId.CategoryId.SHOOTER] = _modDef2346.wFZTLt;
obj[CategoryId.CategoryId.SIMULATION] = _modDef2346.LhKG5r;
obj[CategoryId.CategoryId.SPORTS] = _modDef2346.OwI6rQ;
obj[CategoryId.CategoryId.STORY_RICH] = _modDef2346.lKH6Ua;
obj[CategoryId.CategoryId.STRATEGY] = _modDef2346["3lGUb7"];
obj[CategoryId.CategoryId.SURVIVAL] = _modDef2346["9MM6LP"];
obj[CategoryId.CategoryId.TACTICAL] = _modDef2346.DnEG4n;
const result = size.fileFinishedImporting("modules/global_discovery/games/GlobalDiscoveryGamesUtils.tsx");

export function getTrendingCategoryLabels(arr) {
  const substr = arr.slice();
  const sorted = substr.sort((rank, rank2) => rank.rank - rank2.rank);
  return sorted
    .flatMap((item) => {
      if (null != obj[item.id]) {
        const intl = util.intl;
        items = [intl.string(tmp)];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    })
    .slice(0, React2);
}
export function isNewReleaseTrendingGame(total_players_pct_change, firstReleaseDate, arg2) {
  if (0 === total_players_pct_change) {
    if (null != firstReleaseDate) {
      const parseISOResult = _mod18306.parseISO(firstReleaseDate.slice(0, 10));
      const parseISOResult1 = _mod18306.parseISO(arg2);
      return parseISOResult > _mod18306.subDays(parseISOResult1, React3) && parseISOResult <= parseISOResult1;
    }
  }
  return false;
}
