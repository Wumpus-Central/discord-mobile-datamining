// discord_app/modules/global_discovery/games/GlobalDiscoveryGamesUtils.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2347 from "GlobalDiscoveryGames.messages.js";
import CategoryId from "../../../../discord_common/js/shared/shared-constants/CategoryId.tsx";
import _mod18372 from "../../../../_runtime/metro/18372__.js";
import GlobalDiscoveryGamesConstants from "GlobalDiscoveryGamesConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({
  GLOBAL_DISCOVERY_GAMES_TRENDING_MAX_CATEGORY_LABELS: c2,
  GLOBAL_DISCOVERY_GAMES_TRENDING_NEW_RELEASE_WINDOW_DAYS: c3,
} = GlobalDiscoveryGamesConstants);
let obj = {};
obj[CategoryId.CategoryId.ADVENTURE] = _modDef2347.iscHqp;
obj[CategoryId.CategoryId.CRAFTING] = _modDef2347.xwhzzz;
obj[CategoryId.CategoryId.FANTASY] = _modDef2347["C/c3om"];
obj[CategoryId.CategoryId.FPS] = _modDef2347.k5Z9iC;
obj[CategoryId.CategoryId.HORROR] = _modDef2347.kPg4Tj;
obj[CategoryId.CategoryId.INDIE] = _modDef2347.GrAPLS;
obj[CategoryId.CategoryId.MMO] = _modDef2347.eCCPlU;
obj[CategoryId.CategoryId.OPEN_WORLD] = _modDef2347.Tf238f;
obj[CategoryId.CategoryId.RPG] = _modDef2347.JnJaJN;
obj[CategoryId.CategoryId.SANDBOX] = _modDef2347.HhlHYu;
obj[CategoryId.CategoryId.SCI_FI] = _modDef2347["3CQ9xv"];
obj[CategoryId.CategoryId.SHOOTER] = _modDef2347.wFZTLt;
obj[CategoryId.CategoryId.SIMULATION] = _modDef2347.LhKG5r;
obj[CategoryId.CategoryId.SPORTS] = _modDef2347.OwI6rQ;
obj[CategoryId.CategoryId.STORY_RICH] = _modDef2347.lKH6Ua;
obj[CategoryId.CategoryId.STRATEGY] = _modDef2347["3lGUb7"];
obj[CategoryId.CategoryId.SURVIVAL] = _modDef2347["9MM6LP"];
obj[CategoryId.CategoryId.TACTICAL] = _modDef2347.DnEG4n;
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
      const parseISOResult = _mod18372.parseISO(firstReleaseDate.slice(0, 10));
      const parseISOResult1 = _mod18372.parseISO(arg2);
      return parseISOResult > _mod18372.subDays(parseISOResult1, React3) && parseISOResult <= parseISOResult1;
    }
  }
  return false;
}
